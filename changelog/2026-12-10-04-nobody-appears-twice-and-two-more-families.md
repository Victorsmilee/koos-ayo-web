### Nobody appears twice, and two more families
`hero-couple.jpg` and `listening.jpg` shipped on 9 Dec with what reads as the
same man, paired with a Black woman in one and a white woman in the other.
Same lens, same light, same palette in every prompt, and the model returned
the same face. A man beside two different women reads as one relationship
ending and another starting, which is the opposite of what this product is
for.

`listening.jpg` is regenerated. The man is now in his forties with short locs
and wire framed glasses, and shares nothing with the hero. The prompt in the
README carries those details, because they are the only thing keeping the
cast apart. The rule is written down beside the prompts so the next person
does not have to rediscover it.

**Two more families.** `family-breakfast.jpg`, a Black couple with their
white son, and `family-toddler.jpg`, a Black mother and a white father with
their toddler. The site had one family and it was white.

**The placement `de9ae21` reverted is restored.** That commit was branched
from before #41 and carried the old `/how-it-works` forward, which removed
the `family` figure and 18 lines of this changelog. `family` closes that page
again.

Every photograph is now used, and `walking` is no longer on two pages:
`/` takes `familyToddler` where it had `walking`, `/about` keeps `walking`
and gains `familyBreakfast`, `/how-it-works` keeps `listening` and regains
`family`.

Still AI generated placeholders, still not licensed stock. The instrument did
not move.
