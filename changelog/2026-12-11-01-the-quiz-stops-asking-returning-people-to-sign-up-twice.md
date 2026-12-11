### The quiz stops asking returning people to sign up twice
Someone who already has an account, sent to the quiz from inside the app, read
"Create an account and start here" at the end of it. The site cannot tell who
is signed in: `app.koos-ayo.com` is a different origin, so it cannot read the
app's session cookie, which is the same reason the claim token already travels
in the URL. Building a cross-site identity signal on a public marketing page to
find out would be a new processing activity and is not worth the wording.

So the app says so in the link instead. It adds `from=app`, and with it the
primary call to action reads "Connect this to your account". Everyone else now
gets a quiet second line, "Already have an account? Log in", because the hint
only exists when the app had a chance to add it: a person arriving from an
email, a search result or a shared link has an account nothing knows about. The
hint can only soften the ask, never add one, and forging it changes a label and
still lands on the sign-in page, which is the one place that can actually tell
who you are. The app origin now comes from `APP_SIGNIN` rather than being
written out twice in the component.
