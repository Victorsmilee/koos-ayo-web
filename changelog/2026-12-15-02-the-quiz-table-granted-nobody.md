### The quiz table granted nobody
Every quiz save has failed since the quiz shipped, in both schemas, and nothing
showed it. `0002_quiz.sql` created `quiz_responses`, switched row-level
security on and revoked `anon` and `authenticated`, but never granted
`service_role`, the only role that writes it. Every other written table in
either repository grants its writer; `0001_research.sql` even carries the
comment explaining why a schema outside `public` has to say so out loud.

A grant and a policy answer different questions, and the grant is asked first.
Row-level security decides which rows a role may see once it is allowed near a
table; the grant decides whether it is allowed near the table at all.
`service_role` bypasses RLS, so the policies were never what stopped it.
PostgREST returns `42501` for both, which is why it read as an RLS problem: an
RLS denial says `new row violates row-level security policy`, a missing grant
says `permission denied for table`, and only the wording tells them apart.

The trailer on `0003_quiz_variant.sql` reads "No new policy and no new grant".
That was true, and it is how the gap survived a second pass over the same
table: no new grant was needed, because the first one never existed.

`0004_quiz_grants.sql` grants `service_role` and nothing else, and restates the
revoke so the file cannot be read as loosening anything. Applying it twice
changes nothing the second time.

**Why nothing caught it.** `quiz_responses` was the one KooS table no CI
anywhere applied. The private repository runs a real Postgres against the
tables it owns; this table is created here, and this repository had no database
job at all. So `migration against real postgres` is new: it builds the three
Supabase roles with BYPASSRLS on `service_role`, applies every migration here
twice, and then asserts what a visitor could never reveal, that
`service_role` can actually write a row in both schemas while `anon` and
`authenticated` are still refused. Removed `0004_quiz_grants.sql` and that step
reports `permission denied for table quiz_responses`; restored, it passes.
Verified locally against PostgreSQL 16.15 before the job was written.

A failed save stays silent for the visitor, which is the right behaviour and
was also the reason this ran for weeks: the result page reads state the browser
already holds, so it renders whether or not the row was kept. The e2e suite
asserts what someone sees, and what someone saw was correct. The instrument did
not move.
