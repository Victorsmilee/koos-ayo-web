### "Create an account" on the pattern result is a link, and opens the app on sign-up

Product Owner request. On the result of the pattern check, the sentence
"Create an account only if you want to keep this starting point" named the
step but was plain text, and every button sent people to the app's sign-in
card, which opened on "Welcome back". Someone new had to find the way to
create an account at the bottom of that card.

- **The words "Create an account" in that sentence are now a link**, in all
  six languages. The sentence itself is unchanged: the link is found inside
  each translation, and a test fails if a translation stops containing it.
- **Every link names which side of the app's card to open.** "Save my
  pattern in KooS", the new link and the safety-first "later" link open on
  "Create your account"; "Log in" opens on "Welcome back"; someone the app
  sent here, who already has an account, goes to "Log in". The product pages'
  "Sign up or log in" opens on sign-up, with Log in one tap away at the top
  of the app's card. `APP_MODE_*` in `nav.ts`.

The instrument did not move. The app half is in `koos-ayo`, which reads the
same `mode` values.
