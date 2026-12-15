### Six-language multilingual marketing site, pattern check localisation, and language-aware app handoff

Rolled out the multilingual, localisation, and internationalisation layer across the public KooS marketing website in six languages (English, Spanish, Portuguese, Estonian, Italian, and Yoruba).

- Added explicit language-prefixed routing (`/en`, `/es`, `/pt`, `/et`, `/it`, `/yo`) via the root `middleware.ts` with symmetric `hreflang` alternates, `x-default` pointing to `/en`, multilingual XML sitemap entries, and permanent HTTP 308 redirects for `/safty` and `/<lang>/safty`, while keeping `/whatdoyouthink` untouched and unprefixed.
- Built six-language dictionaries and fallbacks for navigation, homepage, product catalog, country-agnostic safety directory, pattern check, pattern mirror results, safety panel, and guided reflection exercises, including full UTF-8 NFC Yoruba diacritics and `latin-ext` webfont coverage.
- Added flag-free language selectors across header, mobile menu, quiz bar, and footer, plus a non-intrusive browser-language suggestion banner that never forces redirects.
- Preserved canonical quiz question IDs, option values, scoring, distress routing, and anonymous persistence across all languages, with lossless mid-quiz language switching via `sessionStorage` draft snapshots (excluding the unstored client-side safety check).
- Added honest Tier 1 coaching-language disclosures before sign-up on non-English editions and appended `?lang=<code>` (and `?quiz=<uuid>&lang=<code>`) to all outbound `app.koos-ayo.com/signin` links.

The research instrument did not move, and `/whatdoyouthink` is untouched: it
stays unprefixed, out of the locale matcher and out of variant assignment, and
the survey is served in English only.
