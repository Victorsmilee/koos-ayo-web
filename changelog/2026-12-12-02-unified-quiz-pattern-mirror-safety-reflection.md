### Unified quiz upgrade with Pattern Mirror, safety-aware routing, and guided first reflection

Upgraded `/your-pattern` so visitors receive an answer-grounded reflection, a safety check, and an interactive coaching exercise before ever being asked to create an account.

- Enabled choose-up-to-two selection on reaction and trigger questions (plus solo recurring themes) and synthesized co-occurring tendencies side by side in the Pattern Mirror without forcing an artificial rank.
- Rewrote Partnered Q10 around individual agency ("What do you already do that helps you handle difficult moments?") with five balanced options including "Not sure right now".
- Added three-tier safety-aware routing (Standard, High-Distress Wellbeing Check, and explicit Boundary and Safety First mode) backed by a strictly unstored client-side safety check that suppresses message-softening exercises when safety concerns are raised.
- Built a strictly local, client-side first reflection exercise ("Before You Respond" for partnered visitors and "Past Pattern Reflection" for singles and separated visitors) adapting across all four Q12 coaching styles.
- Placed a natural, dismissible account handoff ("Save my pattern" / "Save my reflection") after the interactive exercise while keeping `?quiz=<uuid>` and `?from=app` handoffs intact.

The research instrument did not move. The pattern check at `/your-pattern` is
not the instrument: it is onboarding copy, and `tests/quiz.test.ts` still proves
it never asks about faith or religion.
