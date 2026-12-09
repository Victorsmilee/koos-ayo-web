#!/usr/bin/env python3
"""Fail the build when the site claims a capability that is not built.

Borrowed from the SprintHelm design system, which runs the same guard for the
same reason: marketing copy drifts into the present tense long before the
feature exists, nobody notices because it reads well, and by the time someone
does the claim has been live for months.

KooS has a stricter version of the problem. Brief v2 section 17 gates every AI
feature behind survey evidence, and NONE of them is built. The site may say
what KooS is FOR. It may not say what KooS DOES, in the present tense, about
anything behind sign-in.

What this looks for: a product term from the brief, in a sentence that also
carries a present-tense verb of capability. "KooS learns what works for you"
fails. "KooS is designed to help you notice what works" passes, and so does
anything written as planned or in the future tense.

This is a blunt instrument on purpose. A false positive costs one rewrite; a
false negative is a promise to a person in a difficult moment.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Only user-facing copy. Tests and docs discuss the features by name.
SEARCH = [ROOT / "src" / "app", ROOT / "src" / "components"]

# The six product experiences, exactly as Brief v2 spells them.
FEATURES = [
    "Reaction Interrupt",
    "Before You Send",
    "Challenge Me",
    "Two Truths",
    "Outcome Feedback",
    "Relationship Playbook",
]

# Present-tense capability verbs. "will learn" and "is designed to learn" are
# fine; "learns" is not.
CLAIMS = r"\b(learns?|remembers?|tracks?|analyses|analyzes|detects?|predicts?|knows|understands|adapts?|personalises|personalizes)\b"

# Phrasings that make a sentence a plan rather than a claim.
HEDGES = r"\b(will|planned|roadmap|is designed to|designed to|not yet|coming|when it|once it|intends?|aims? to|would)\b"

# Saying KooS does NOT do something is the opposite of over-claiming, and the
# site says it deliberately: "Not a judge. It won't diagnose you." The first
# run of this guard flagged exactly that, which would have taught everyone to
# ignore it. Note the curly apostrophe: the copy is HTML and uses &rsquo;,
# which decodes to U+2019, so a straight-quote-only pattern misses "won't".
NEGATED = (
    r"\b(no|not|never|cannot|can't|can\u2019t|won't|won\u2019t|doesn't|doesn\u2019t|"
    r"does not|will not|isn't|isn\u2019t|is not|without|neither|nor|avoid|refuses?)\b"
    r"|&rsquo;t\b"
)

FORBIDDEN = [
    # Absolute promises nobody can keep, in a category where a false promise
    # does real harm.
    (r"\bfix(es|ing)? your relationship\b", "KooS cannot promise to fix a relationship"),
    (r"\bguarantee(s|d)?\b", "no guarantees about a relationship outcome"),
    (r"\bscientifically (proven|validated)\b", "no validity evidence exists"),
    (r"\bclinically (proven|validated|tested)\b", "KooS is not a clinical product"),
    (r"\bdiagnos(e|es|is|tic)\b", "KooS does not diagnose anyone"),
    (r"\b(is|as) therapy\b", "KooS is not therapy"),
]


def strip_comments(text: str) -> str:
    text = re.sub(r"/\*[\s\S]*?\*/", "", text)
    return re.sub(r"(^|[^:])//.*$", r"\1", text, flags=re.M)


def sentences(text: str):
    """Split on sentence punctuation only, never on newlines.

    JSX wraps mid-sentence, so splitting on \n tore "No app can\nguarantee a
    relationship" in half and the second half read as a promise. Collapse the
    whitespace first, then split, so a sentence is a sentence whatever the
    formatter did to it.
    """
    flat = re.sub(r"\s+", " ", text)
    for raw in re.split(r"(?<=[.!?])\s+", flat):
        s = raw.strip()
        if s:
            yield s


def main() -> int:
    problems: list[str] = []
    checked = 0

    for root in SEARCH:
        for path in sorted(root.rglob("*.tsx")):
            code = strip_comments(path.read_text(encoding="utf-8"))
            checked += 1
            rel = path.relative_to(ROOT)

            for sentence in sentences(code):
                negated = re.search(NEGATED, sentence, re.I) is not None

                for pattern, why in FORBIDDEN:
                    if re.search(pattern, sentence, re.I) and not negated:
                        problems.append(f"{rel}: {why}\n      {sentence[:110]}")

                if not any(f in sentence for f in FEATURES):
                    continue
                if re.search(HEDGES, sentence, re.I) or negated:
                    continue
                if re.search(CLAIMS, sentence, re.I):
                    problems.append(
                        f"{rel}: present-tense capability claim for an unbuilt feature"
                        f"\n      {sentence[:110]}"
                    )

    if problems:
        print(f"check-claims: {len(problems)} problem(s) in {checked} files\n")
        for p in problems:
            print(f"  {p}\n")
        print("Write it as planned, or in the future tense, or do not say it.")
        return 1

    print(f"check-claims: {checked} files, no unbuilt capability claimed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
