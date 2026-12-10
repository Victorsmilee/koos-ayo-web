### The quiz stopped promising a number, and grew four questions
The copy said "eight questions" in seven places. It stopped being true the day
the solo path was added: someone who answers "Single at the moment" is asked
eight questions and someone dating is now asked twelve, so no single number
describes a quiz that branches. It was also the one promise on the page a
visitor could catch us breaking inside ninety seconds. Every count is gone from
the home page, the `/your-pattern` metadata, the consent screen, the privacy
notice and the structured data, replaced by the time it takes, which is true on
both paths and is what someone actually wants to know. The progress indicator
inside the quiz stays, because "3 of 8" is counted from the path the visitor is
on and cannot be wrong.

`tests/homepage.test.ts` now fails the build if any of those five files states a
count again, in words or digits, or interpolates `TOTAL_QUESTIONS` into copy.

The partnered path went from eight questions to twelve and the solo path from
five to eight, each new question held to the same test as the original eight:
it has to change what KooS does on someone's first day. `trigger` and `timing`
say where to put Reaction Interrupt, which is useless if it fires at the wrong
moment, because "late at night" and "over text" are different products.
`repair` is the strongest single signal in the set, since how a disagreement
ends predicts more than how loud it got, and "it is never mentioned again" now
routes to Two Truths ahead of the reaction rule. `strength` earns its place
differently: twelve screens of what is wrong is a bad first experience of a
product about togetherness, and the answer gives the result screen something
true to build on. The solo path takes the same three in the past tense and
stays the shorter one, because padding it to match would be asking for our
benefit rather than the visitor's.

Every new answer routes. `resultPath` was extended rather than left to ignore
them, and the existing guard that every branch matches a real option text still
passes. The solo path still ends on "Prepare myself for a healthier future
relationship", which a test asserts.

The instrument did not move. No survey question, option, or thank-you wording
changed. The quiz at `/your-pattern` is a funnel, not the measuring device, and
`src/lib/questions.ts` is untouched.

