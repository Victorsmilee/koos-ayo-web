### The brand grows a colour for destroying things

Everything interactive in KooS is one purple, deliberately. The account
deletion control was that same purple, which made **Erase all relationship
data** look exactly like **Save**. That is the one button where reading it
wrong cannot be undone.

`danger` is now a token, in both repositories, for destructive controls and
the text that warns about them. It is not an attention colour and not a
form-validation colour. `rose` still cannot be a control: that rule is
unchanged and its test still enforces it.

All four values clear WCAG AA in light and dark, and `scripts/contrast.py`
holds `danger` to text contrast on every surface it meets rather than the 3:1
a control without a label would need. Seventy pairs now pass instead of
fifty-eight.
