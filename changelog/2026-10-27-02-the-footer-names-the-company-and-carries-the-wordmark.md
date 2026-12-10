### The footer names the company, and carries the wordmark
A new band under the crisis line: the KOOS-AYO wordmark and the copyright on the
left, "Developed and operated by Eben EIO Global OU" on the right, stacked on a
phone. The plain-text KOOS-AYO that used to head the footer is gone, because the
real wordmark now sits below it.

The company name lives in `src/lib/operator.ts` and nowhere else, and the
no-hardcode guard fails the build on a second spelling of it. The footer and the
published notice disagreeing about who runs the service is precisely the drift
that guard exists to stop.

