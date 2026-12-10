#!/usr/bin/env python3
"""Assemble CHANGELOG.md from the one-entry-per-file sources in changelog/.

    python3 scripts/build-changelog.py           # write CHANGELOG.md
    python3 scripts/build-changelog.py --check    # fail if it is out of date

WHY THIS EXISTS
    Product Owner decision, 10 Dec 2026. Every pull request adds a changelog
    entry, every entry went under today's date heading, and every branch
    therefore inserted text at the same line of the same file. Two branches open
    on one day conflicted, every time, with no exceptions: four times on 10 Dec
    alone, and the rule book already named CHANGELOG.md as "the usual offender".

    The conflicts were never about the content. They were about the shape of the
    file. One entry per file means two branches touch two different paths and
    git has nothing to reconcile.

NAMING
    changelog/YYYY-MM-DD-NN-some-slug.md

    The date orders the entries, NN orders entries made on the same day, and the
    slug is for the human scanning the directory. Take the next free NN for
    today and the entry lands at the top of that day, which is where the newest
    thing belongs. If two branches pick the same NN, the files still do not collide:
    they are different paths, and the only cost is that the two entries sort
    next to each other in an order nobody chose.

    changelog/_header.md is the preamble and is not an entry.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "changelog"
OUT = ROOT / "CHANGELOG.md"

MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

NAME_RE = re.compile(r"^(\d{4})-(\d{2})-(\d{2})-(\d{2})-[a-z0-9-]+\.md$")


def entries():
    """Every entry file, newest date first, then by the NN within a date."""
    found = []
    for path in sorted(SRC.glob("*.md")):
        if path.name == "_header.md":
            continue
        m = NAME_RE.match(path.name)
        if not m:
            raise SystemExit(
                f"changelog/{path.name} is not named YYYY-MM-DD-NN-slug.md\n"
                "  The date and sequence are what order the file; a name this "
                "script cannot read is an entry that would silently vanish."
            )
        y, mo, d, n = (int(g) for g in m.groups())
        found.append(((y, mo, d), n, path))
    if not found:
        raise SystemExit("changelog/ holds no entries")
    # Newest first: date descending, and sequence descending inside a date, so
    # an entry added today takes the next free number and lands at the top.
    found.sort(key=lambda e: (tuple(-v for v in e[0]), -e[1]))
    return found


def build() -> str:
    out = [(SRC / "_header.md").read_text(encoding="utf-8").rstrip("\n"), ""]
    current = None
    for date, _n, path in entries():
        if date != current:
            y, mo, d = date
            out.append(f"## {d} {MONTHS[mo - 1]} {y}")
            out.append("")
            current = date
        out.append(path.read_text(encoding="utf-8").strip("\n"))
        out.append("")
    return "\n".join(out).rstrip("\n") + "\n"


def main() -> int:
    text = build()
    if "--check" in sys.argv:
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != text:
            print("CHANGELOG.md is out of date. Run: npm run changelog")
            return 1
        print(f"CHANGELOG.md is up to date ({len(entries())} entries)")
        return 0
    OUT.write_text(text, encoding="utf-8")
    print(f"CHANGELOG.md written from {len(entries())} entries")
    return 0


if __name__ == "__main__":
    sys.exit(main())
