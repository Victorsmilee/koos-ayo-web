### How pull requests are made and merged, written down
Three rules changed in conversation, and only one place makes them stick, so
`CLAUDE.md` now carries them. A session that has not read that thread reads
the file instead, and the file was still saying the opposite.

**Pushing and opening a pull request no longer need to be asked for.** Merging
still does, and is done by a human by hand. That split is the point: the cost
of an unwanted branch is a branch, the cost of an unwanted merge is
production.

**Check the pull request before pushing.** Twice on 9 Dec a branch looked
unpushed when its pull request had merged and the branch had been deleted.
Pushing would have recreated a branch the merge tidied away. A local branch
with no remote counterpart usually means the work landed.

**Every pull request stands alone, arrives without conflicts, and says how to
test it.** The independence rule is new and this repository has already broken
it once: #41 depended on #40, because the photograph was committed in one and
placed in the other. Under this rule that is one pull request.

No behaviour changed and no respondent sees anything different. The instrument
did not move.

---

