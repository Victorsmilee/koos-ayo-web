### The quiz gets an end-to-end suite, a working sound, and a face
**The sound was silent, and three separate things were wrong with it.** It
played at 110Hz, which laptop and phone speakers roll off hard below; at a
level of 0.045, roughly -27dBFS; under a 420Hz low-pass that cut most of what
little was there. And it never called `resume()`, so on Safari and iOS the
context stayed suspended and produced nothing at all, with no error anywhere.

It is now **music rather than a tone**, which the held chord never was: a held
chord reads as a test signal, which is the opposite of calming. Four chords in
a slow loop, nine seconds each, each one breathing in over about four seconds
and out again, with single notes falling across them at a pace closer to a
resting heartbeat than to a melody. A generated reverb, noise with an
exponential decay rather than an impulse file, so notes end by fading instead
of stopping.

The progression is i, VI, III, VII in A minor. It never lands firmly on home,
so it does not ask for attention, and it carries no major-key brightness
telling someone to feel better than they do: a quiz about difficult
conversations should not sound cheerful at them.

Still generated in the browser, so still no file to download and no third-party
host. Still quiet, and still off by default.

**The quiz now has an end-to-end suite**, which it should have had when it
shipped. Eight specs across a phone and a desktop viewport: nothing is stored
before consent, the consent screen says what is kept, all eight questions walk
through to a result, **the result actually follows the answers**, Back returns
the previous answer rather than losing it, the multi-select stops at its limit,
no third-party request is made, and the sound starts when asked.

The sound spec asserts on the audio graph itself, because that is the only way
to tell "playing quietly" from "not playing". It was checked against the broken
version: it fails on 0.045 and passes on the fix.

**A mark, and a less empty page.** Two overlapping circles with the lens picked
out, which is the wordmark's own idea rather than a new one, plus a soft wash
behind the card. Deliberately not an illustration of a couple: the brand guide
rules out the stock-photography cliche, and a drawing of two people has the
same problem of telling someone what their relationship should look like before
they have answered anything. The wash is scoped to this route rather than added
to `globals.css`, which is the shared token file copied into `apps/app`.

The naming guard caught the new component's own doc comment writing KOOS. That
is the guard doing exactly what it was added for.

This work sits on top of the Next.js and zod upgrade rather than beside it,
because it has to: on 16.4.2 `next build` now fails with a `SecurityFatalError`
on every run rather than once, so the branch could not build at all until the
upgrade was underneath it.

The instrument did not move. No survey copy changed.


