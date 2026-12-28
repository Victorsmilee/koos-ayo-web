### Pricing shows Free, Plus and Soul, monthly or yearly

The pricing page now shows three plans in the order the Product Owner decided
on 28 Dec 2026: KooS Free, KooS Plus and KooS Soul. A Monthly/Yearly toggle
switches every paid price at once.

- KooS Free costs €0 with no card and no time limit. It includes the pattern
  check, 5 AI uses a month and one Soul conversation to try.
- KooS Plus costs €7.99 a month or €59.99 a year, and also includes a Soul
  conversation to try.
- KooS Soul costs €12.99 a month or €99.99 a year, and adds Soul's voice.

The founding offer is shown on the Plus card: €4.99 a month for the first
90 days, then €7.99, for the first 100 members who join within 6 months of
launch. The 90 days run from the day each member joins, so someone who joins
in month 6 still gets all of them. The offer cannot be claimed until the
launch date is decided.

Every price now comes from one file, `src/lib/plans.ts`. The pricing page and
the home page both read it, so the home page no longer says €59 while the
pricing page says €59.99. The signed-in app keeps a copy of that file for its
Plan & Billing page. The claims guard now reads the price list too, because
the pricing page shows its lines word for word.

The instrument did not move.
