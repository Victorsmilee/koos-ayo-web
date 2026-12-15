### SEO-safe dropdown navigation, dedicated product experience pages, and /safty redirect

Reorganised the top navigation bar into calm, crawler-friendly dropdowns and added dedicated pages for each planned KooS product experience.

- Updated the header to six clear slots (`Home`, `Products`, `How it works`, `Guides`, `About`, `More`) while rendering every dropdown link directly in the initial server-rendered HTML so search and AI crawlers index every URL without clicking.
- Created `/products` and seven statically generated `/products/[slug]` pages (`Reaction Interrupt`, `Before You Send`, `Two Truths`, `Challenge Me`, `Speak with Soul`, `Outcome Feedback`, `Relationship Playbook`), each with plain conditional explanations, real-moment examples, clear boundaries, Schema.org JSON-LD, and CTAs to `Discover your pattern` and KooS sign-up.
- Surfaced `Safety and support` directly inside the `More` header dropdown and added a permanent HTTP 308 redirect from `/safty` to `/safety`.
- Added `/products` and all seven product pages to `/sitemap.xml`, `llms.txt`, and `llms-full.txt`.

The research instrument did not move.
