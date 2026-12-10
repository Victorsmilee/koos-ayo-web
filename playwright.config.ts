import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, devices } from '@playwright/test'

/** The newest chromium this container happens to ship, or null. */
function findContainerChromium(): string | null {
  for (const root of ['/opt/pw-browsers', '/ms-playwright']) {
    if (!existsSync(root)) continue
    const builds = readdirSync(root)
      .filter((d) => /^chromium(?:_headless_shell)?-\d+$/.test(d))
      .sort((a, b) => Number(b.split('-').pop()) - Number(a.split('-').pop()))
    for (const build of builds) {
      const candidates = [
        join(root, build, 'chrome-linux64', 'chrome'),
        join(root, build, 'chrome-linux', 'chrome'),
        join(root, build, 'chrome-headless-shell-linux64', 'chrome-headless-shell'),
        join(root, build, 'chrome-linux', 'headless_shell'),
      ]
      for (const candidate of candidates) {
        if (existsSync(candidate)) return candidate
      }
    }
  }
  return null
}

/**
 * The survey is answered on phones, so the phone viewport is a first-class run
 * rather than an afterthought. Both projects run the same specs.
 *
 * Specs that need a database skip themselves when SUPABASE_URL is absent, so a
 * developer without credentials still gets the UI suite. CI supplies the
 * staging credentials and runs everything.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: false, // one survey row at a time: these specs share a cookie jar per worker
  workers: 1,
  // These drive a real survey against a real database, so a test can legitimately
  // take longer than the 30s default: walking to a later section is several
  // round trips. The previous timeout masked a hang as a plain timeout.
  timeout: 90_000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://127.0.0.1:3000',
    /*
     * Use a browser that is already on the machine.
     *
     * PLAYWRIGHT_CHROMIUM_PATH still wins when it is set. When it is not, we
     * LOOK for the container's build rather than requiring anyone to know the
     * path, because the path carries a version number and the version changes
     * when the container is rebuilt. It did: every spec failed with
     * "executable doesn't exist at .../chromium-1194/..." on a machine that
     * had chromium-1243 sitting next to it, and the dead path was written
     * into CLAUDE.md where it read like a fact.
     *
     * Falling back to {} is deliberate: CI downloads its own browser, and
     * there is nothing to find there.
     */
    launchOptions: (() => {
      const explicit = process.env.PLAYWRIGHT_CHROMIUM_PATH
      if (explicit) return { executablePath: explicit }
      const found = findContainerChromium()
      return found ? { executablePath: found } : {}
    })(),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: 'npm run start',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
