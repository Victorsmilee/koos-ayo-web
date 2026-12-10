### One branch in flight means across both repositories
The rule said "nothing else merges to `main`", which reads as this repository's
`main` alone. That is not what it has to mean. Several files are deliberately
duplicated between here and the private repository, each copy naming the other,
and a duplicated file with two writers is the one shape a serialised branch
cannot fix, because a branch is per repository. The private repository's
`CLAUDE.md` states the rule across the pair, so this one now says the same
thing instead of quietly permitting more.
