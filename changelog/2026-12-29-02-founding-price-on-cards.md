### Founding prices on the Plus and Soul cards, and Soul marked most popular

Product Owner decision, 29 Dec 2026. The founding offer now covers Soul as
well as Plus: Plus is €4.99 a month instead of €7.99, Soul €8.99 instead of
€12.99, each for a founding member's first 90 days, then the plan's normal
monthly price. The first 100 members who join within 6 months of launch
share one pool of seats across both plans, not 100 each.

On `/pricing`, with Monthly selected, each card now shows the founding price
large with the normal price struck out beside it (read aloud as "normally
€7.99"), and the founding line sits under both paid cards. Yearly prices are
not discounted, so the Yearly view strikes nothing out. Soul carries a "Most
popular" badge and the highlight that used to sit on Plus.

Every number comes from `FOUNDING_OFFER` and `MOST_POPULAR_PLAN` in
`plans.ts`, changed in the same pass in the app's copy, where Plan & Billing
shows the same cards and Stripe gets a second founding coupon. The
instrument did not move.
