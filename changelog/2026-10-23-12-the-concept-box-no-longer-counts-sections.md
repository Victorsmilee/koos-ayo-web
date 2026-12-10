### The concept box no longer counts sections
`screen === 4` pinned the concept description to a section by number, so
reordering or inserting a section would have floated it onto the wrong one
silently. The section now carries its own `conceptBox`, so position comes from
the instrument.

`conceptBox` moved above `sections` in the file, because a const is not hoisted
and referencing it later would fail at module load rather than at build.

Screen 0 became a named `INTRO` for the same reason, and the no-hardcode guard
now flags section indices as well as question ids and table names. Verified by
regression.


