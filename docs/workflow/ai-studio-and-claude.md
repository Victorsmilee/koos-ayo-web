# The build and review loop

How a change gets from an idea to `main` when Google AI Studio and Claude both
work on this repository. The rules are in `CLAUDE.md` under "Who writes, who
reviews"; this is the operating manual, with the prompts to paste.

The short version: **AI Studio writes, Claude reviews with evidence, you merge.**

## What this does and does not solve

It solves one thing completely. Two tools cannot edit the same line of the same
file if only one of them commits, so the merge conflicts stop.

It does not, by itself, make anything correct. A single writer with no gates
produces orderly, untested work. Everything below the role split is what buys
correctness, and the loop is worth running only with all of it.

| Problem | What fixes it |
| --- | --- |
| Two tools editing the same line | Single writer per branch |
| Two branches editing the same file | One entry per file in `changelog/` |
| A stale import base | One branch in flight at a time |
| Bugs you can see by reading | Review |
| Bugs you cannot see by reading | A reviewer that runs the code |
| A fix that breaks something else | The second verification gate |
| A green merge that is wrong in production | The smoke check after merging |

## Before you start

1. Nothing else is open against `main`. Check it.
2. AI Studio's import is from the current `main`, not from a snapshot taken
   before the last merge.

## Step 1. Build, in AI Studio

Paste this, with your change described at the end.

```text
You are the only thing committing to this branch. Work on feature/<name>,
never on main.

Read CLAUDE.md first and follow it, in particular: nothing is hardcoded, the
hard rules on privacy and row-level security, the naming rule, and the
research instrument in src/lib/questions.ts which must not move.

Keep the change scoped to what I describe. No unrelated edits, no drive-by
refactors, no new dependencies without saying why.

A behaviour change needs a test that fails without it.

Add a changelog entry as a NEW FILE at changelog/YYYY-MM-DD-NN-slug.md holding
one "### Heading" and the entry. Never edit CHANGELOG.md by hand. Then run
npm run changelog.

Then run, and paste the real output of each:
  npm run verify
  npm run e2e

If either is red, fix it before you answer. Do not describe a run you did not
do.

Finish with:
  - every file created or changed, and in one line, why
  - how to test it: the commands, what to look at, what result proves it works
  - whether the research instrument moved

The change:
<describe it here>
```

## Step 2. Push

In AI Studio, Settings, GitHub, push to the `feature/*` branch. Never `main`.

## Step 3. Review, in Claude

Paste this. You do not need to paste AI Studio's summary, and it is better if
you do not: a summary written by the tool under review points attention at what
it already knows it changed.

```text
Review the branch feature/<name> against main.

Do not push to this branch and do not commit to it. You may run anything.

Read the diff first, before any description of it.

Then actually run it:
  npm run verify
  npm run e2e
and whatever else proves or disproves the change: a browser, a measurement, a
deliberate break to show a guard fires.

Check it against CLAUDE.md, and say which of these it breaks, if any:
  - relationship content, survey answers or emails logged, tracked or sent
  - a secret behind NEXT_PUBLIC_
  - an anon policy on a research table, or .select() on an RLS-locked write
  - a survey email inside the answers payload
  - a third-party script on /whatdoyouthink
  - one partner able to see another's private content
  - the research instrument moved
  - a hardcoded question id, table or schema name
  - a behaviour change with no test that fails without it
Those block the merge. Everything else is advice.

Give me back:
  1. BLOCKING findings, each with the evidence: the failing output, the diff,
     the measurement. No evidence means it is not blocking, so say so.
  2. Advice, ranked, same standard.
  3. Tests worth adding, as code.
  4. A numbered fix list I can paste straight into AI Studio. Each fix
     self-contained: the file, what to change, and why.

If you could not run something, say which and why. Never report a pass you did
not see.
```

## Step 4. Fix, in AI Studio

```text
Apply these fixes. Do not change anything they do not ask for, and do not
regress what already works.

<paste Claude's numbered list>

Add the tests from the review.

Then run again and paste the real output:
  npm run verify
  npm run e2e

Tell me which fixes you applied, which you did not and why, and whether the
research instrument moved.
```

Push to the same branch.

**If anything is still disputed after this second pass, it comes to you.** Ask
for both positions in one paragraph each and decide. A third lap means the two
tools disagree about judgement rather than facts, and another lap will not
settle that.

## Step 5. Open the pull request

It carries, per `CLAUDE.md`:

- that it stands alone, with no other pull request waiting on it
- no conflicts
- **How to test**: the commands, what to look at, what proves it works
- the merge order, with the reason, even when the answer is "this one, alone"
- whether the research instrument moved
- `Developed by Eben EIO Global (c)`, and no AI attribution of any kind

## Step 6. Merge, then look

Wait for CI. Merge by hand, with **Create a merge commit**, never squash.

Then **open the page on production and check the change is really there.**

This step exists because of a specific failure. On 10 Dec 2026 a merged commit
silently reverted a photograph block that an earlier pull request had added.
Both pull requests were green. Nobody looked, and the page was wrong for a day.

## If you are using this on another project

Steps 1 to 6 and the prompts are portable. These parts are ours:

- `feature/*` branching and merge commits, never squash
- the changelog entry as a file, and `npm run changelog`
- the research instrument that must not move
- `Developed by Eben EIO Global (c)` with no AI attribution
- the specific blocking list, which is this repository's hard rules

Swap that list for the other project's own. The shape that matters is: one
writer, a reviewer that runs things, evidence instead of opinion, a named set
of findings that block, two passes then a human decides, and somebody looking
at production afterwards.
