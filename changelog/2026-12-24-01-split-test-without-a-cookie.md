### The home page split test no longer stores anything on your device

The `koos-exp` cookie is gone. It remembered which of two home page headlines
a visitor had seen, for six months, and it was not strictly necessary, so the
ePrivacy rule would have needed a consent banner in front of it. The Product
Owner chose on 24 December to keep the experiment and drop the cookie instead.

The home page now picks a headline each time it opens, and the quiz link
carries the letter for it (`?v=a` or `?v=b`). The quiz keeps the letter in
memory for that visit and saves it with the answers, so completion can still
be compared per headline. A returning visitor may see the other headline, which
means the test compares page views rather than people; that cost was accepted.
A browser still holding the old cookie has it removed on its next visit.

Two things this fixed along the way. The quiz reported every start as
headline "a", so the dashboard could never have compared the two. And the
quiz never sent the letter with its saves, so the column meant to hold it in
the database was always empty.

The privacy notice says all of this, and the Article 30 record in the private
repository moved first (`ropa-product.md` v1.14). The research instrument did
not move.
