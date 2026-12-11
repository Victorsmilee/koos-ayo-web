### The function region is in git now, and a test holds it there
Four pages tell a respondent the code handling their answers runs in Frankfurt,
and `docs/gdpr/ropa.md` in the private repository says the same. The only thing
making that true was a dropdown in the Vercel dashboard: nothing in the
repository recorded it, and nothing would have failed if it changed. `vercel.json`
now pins `fra1` and `tests/hosting.test.ts` ties the pin to the copy, so moving
the region turns the published notice into a false claim and the build goes red
rather than the notice going quietly wrong. The suite was run against a pin
moved to `iad1` and against two regions at once, and failed both times. Note
that the region binds at deploy time, so a green suite says the repository is
right, not that production has caught up. The test holds the pin and the copy together without locking the city in:
naming no city passes, because whether the notice should name one at all is
a question for qualified review, and naming the wrong city fails.
