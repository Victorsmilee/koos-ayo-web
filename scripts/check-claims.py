#!/usr/bin/env python3
"""Fail the build when the site claims a capability that is not built.

Borrowed from the SprintHelm design system, which runs the same guard for the
same reason: marketing copy drifts into the present tense long before the
feature exists, nobody notices because it reads well, and by the time someone
does the claim has been live for months.

KooS has a stricter version of the problem. The Product Owner waived Brief v2
section 17's survey-evidence gate on 30 Dec 2026, and every AI feature is now
built and live in the signed-in app. That makes the guard more important, not
less: a public page that over-promises what an AI feature does, to someone in
a difficult moment, is a bigger risk once the feature is real than while it
was still a plan. The site may say what KooS is FOR, and may say the app
exists and is free to test. It may not say what KooS's AI DOES, in the
present tense, as a guarantee.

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

# Single files of user-facing copy that live outside those folders. The price
# list holds every plan's "includes" lines, which the pricing page renders
# word for word (added 28 Dec 2026).
EXTRA_FILES = [ROOT / "src" / "lib" / "plans.ts"]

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

# The product name as the SUBJECT of a capability verb.
#
# Added 9 Dec 2026. The guard only looked at sentences naming one of the six
# experiences, so "KooS helps you pause before you react" sailed through and
# sat in the site-wide meta description, which is the single most syndicated
# sentence on the site.
#
# Why this is a tight pattern rather than "KooS" in the FEATURES list: the
# sentence splitter sees a TSX file without punctuation as one long sentence,
# and "KooS" appears in imports, package names and titles. The blunt version
# flagged four files and none of them was a claim. This requires the verb to
# follow the name directly, with at most an adverb between and no punctuation,
# so "KooS helps you" is caught while "KooS: learn how your relationship
# works" and "KooS is being built to help" are not.
SUBJECT_CLAIM = (
    r"\bKooS\s+(?:\w+ly\s+)?"
    r"(?:helps?|coaches|guides?|teaches|shows|learns|remembers|tracks|knows|"
    r"understands|analyses|analyzes|detects|predicts|adapts|fixes|solves)\b"
)

# Phrasings that make a sentence a plan rather than a claim.
HEDGES = r"\b(will|planned|roadmap|is designed to|designed to|not yet|coming|when it|once it|intends?|aims? to|would)\b"

# Saying KooS does NOT do something is the opposite of over-claiming, and the
# site says it deliberately: "Not a judge. It won't diagnose you." The first
# run of this guard flagged exactly that, which would have taught everyone to
# ignore it. Note the curly apostrophe: the copy is HTML and uses &rsquo;,
# which decodes to U+2019, so a straight-quote-only pattern misses "won't".
# A negation only counts when it is NEAR the thing it negates.
#
# This used to be "does a negation word appear anywhere in the sentence", and
# on 9 Dec 2026 that was widened to include "nothing". Testing the widened
# version with a deliberately false sentence showed the hole: "Relationship
# Playbook learns what works for you and nothing wider" was waved through,
# because the word "nothing" was in the sentence at all. A guard that can be
# switched off by an unrelated clause is worse than no guard, because people
# trust it.
#
# So the window is six words before the match. "it won't diagnose you" and
# "Nothing on this site is a diagnosis of you" both pass. A claim with a
# negation somewhere else in the sentence does not.
NEGATIONS = {
    "no", "not", "never", "nothing", "none", "nobody", "cannot", "without",
    "neither", "nor", "avoid", "avoids", "refuse", "refuses", "isn", "doesn",
    "won", "can", "don", "aren", "wasn",
}

# Words that only mean negation when an apostrophe-t follows, e.g. "can't".
# Splitting on word characters turns "won't" into "won" and "t", so the stems
# above are matched and "can" alone would be a false negative. Accepted: "can"
# on its own before a claim verb is almost always "can learn", which is a
# hedge anyway.

NEGATION_WINDOW = 6


def negated_near(sentence: str, start: int) -> bool:
    """True when a negation sits within NEGATION_WINDOW words before `start`."""
    before = re.findall(r"[\w\u2019']+", sentence[:start].lower())
    for word in before[-NEGATION_WINDOW:]:
        if word in NEGATIONS:
            return True
        # &rsquo;t and the straight-quote form, once the entity is split up.
        if word.endswith("rsquo") or word == "t":
            return True
    return False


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

    paths = [p for root in SEARCH for p in sorted(root.rglob("*.tsx"))]
    for path in paths + EXTRA_FILES:
        code = strip_comments(path.read_text(encoding="utf-8"))
        checked += 1
        rel = path.relative_to(ROOT)

        for sentence in sentences(code):
            for pattern, why in FORBIDDEN:
                for m in re.finditer(pattern, sentence, re.I):
                    if not negated_near(sentence, m.start()):
                        problems.append(f"{rel}: {why}\n      {sentence[:110]}")
                        break

            for m in re.finditer(SUBJECT_CLAIM, sentence):
                if negated_near(sentence, m.start()) or re.search(
                    HEDGES, m.group(0), re.I
                ):
                    continue
                problems.append(
                    f"{rel}: KooS is the subject of a present-tense capability"
                    f"\n      {m.group(0)}"
                )
                break

            if not any(f in sentence for f in FEATURES):
                continue
            if re.search(HEDGES, sentence, re.I):
                continue
            for m in re.finditer(CLAIMS, sentence, re.I):
                if negated_near(sentence, m.start()):
                    continue
                problems.append(
                    f"{rel}: present-tense capability claim for an unbuilt feature"
                    f"\n      {sentence[:110]}"
                )
                break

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
