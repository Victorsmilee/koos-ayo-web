### The changelog stopped colliding, and the build loop got gates
Every changelog entry went under today's date heading in one file, so every
branch inserted text at the same line of the same file. Two branches open on
one day conflicted, every time, with no exceptions: four of them on 10 Dec
alone, and `CLAUDE.md` already named `CHANGELOG.md` as the usual offender
without drawing the conclusion. The conflicts were never about content. They
were about the shape of the file.

Entries are now one file each, at `changelog/YYYY-MM-DD-NN-slug.md`, and
`CHANGELOG.md` is generated from them by `scripts/build-changelog.py`. Two
branches touch two different paths and git has nothing to reconcile. All 51
existing entries were split out mechanically and the result was differenced
against the original: the content is identical, three blank lines were added
where entries used to run together. `npm run changelog:check` is in `verify`
and in CI, so the generated file cannot go stale, which was checked by adding a
stray line and watching it go red.

`CLAUDE.md` gains a section on who writes and who reviews. Google AI Studio is
the only thing that commits to a feature branch; Claude reviews it and does not
push to it. The important part is the distinction the plan it came from did not
draw: **a single writing tool buys serialisation, not correctness.** It stops
two tools editing the same line and finds no bugs at all.

So the correctness comes from gates, and they are named. A review arrives with
evidence, which means a failing test, a diff or a measurement rather than an
opinion, and the reviewer therefore runs the code instead of only reading it.
Reading `scripts/outline-wordmark.py` shows a plausible loop over glyph widths;
the missing kerning only appears when you run it and difference the output.
Findings that block a merge are listed rather than left to judgement, and they
are this repository's existing hard rules. Review goes two passes and then
becomes a Product Owner decision. One feature branch is in flight at a time,
which is the expensive rule and is written down as expensive. Somebody opens
the page on production after merging, because on 10 Dec a merged commit
silently reverted a photograph block that an earlier pull request had added,
both were green, and the page was wrong for a day.

`docs/workflow/ai-studio-and-claude.md` carries the loop with the prompts to
paste at each step, and separates what is portable to another project from what
is ours.

The instrument did not move.
