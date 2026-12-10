### A defect the footer work surfaced
`<Wordmark>` sizes itself inline at 1.6em, which beats any Tailwind height
class. In 14px footer type that renders the mark at 99px wide, under the 120px
minimum the brand guide sets. It now takes an explicit `width`, and an
end-to-end test measures the rendered width rather than trusting the markup,
because nothing short of a render catches this.


