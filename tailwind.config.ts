import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Three layers. See globals.css for why.
        bg: 'var(--koos-bg)',
        surface: 'var(--koos-surface)',
        raised: 'var(--koos-raised)',
        line: 'var(--koos-line)',
        'line-strong': 'var(--koos-line-strong)',
        'control-line': 'var(--koos-control-line)',

        // The only interactive colour.
        accent: 'var(--koos-accent)',
        'accent-hover': 'var(--koos-accent-hover)',
        'accent-soft': 'var(--koos-accent-soft)',
        'on-accent': 'var(--koos-on-accent)',

        ink: 'var(--koos-ink)',
        muted: 'var(--koos-muted)',

        // Display decoration only — never body text, never a control.
        rose: 'var(--koos-rose)',
        'rose-deep': 'var(--koos-rose-deep)',

        // Destructive actions only. The single exception to "if it is
        // interactive, it is accent"; see globals.css.
        danger: 'var(--koos-danger)',
        'danger-hover': 'var(--koos-danger-hover)',
        'danger-soft': 'var(--koos-danger-soft)',
        'on-danger': 'var(--koos-on-danger)',
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        // The wordmark only. It is drawn against Inter's metrics and breaks
        // without them; see docs/brand/logo/font-dependency-test.png.
        mark: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        // Two caps on purpose: paragraph measure is a readability constraint,
        // card layout is not, so a wide section and a narrow paragraph coexist.
        content: '1240px',
        prose: '640px',
      },
      borderRadius: {
        koos: '10px',
        'koos-lg': '16px',
      },
      boxShadow: {
        'koos-card': 'var(--koos-shadow-card)',
        'koos-media': 'var(--koos-shadow-media)',
        'koos-cta': 'var(--koos-shadow-cta)',
        'koos-cta-hover': 'var(--koos-shadow-cta-hover)',
      },
      transitionTimingFunction: {
        koos: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      letterSpacing: {
        eyebrow: '0.09em',
      },
    },
  },
  plugins: [],
} satisfies Config
