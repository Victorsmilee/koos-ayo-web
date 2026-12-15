-- Let the server write quiz_responses at all.
-- Run once, in the Supabase SQL Editor. Idempotent: safe to re-run.
--
-- WHAT WAS WRONG
--   0002_quiz.sql created the table, switched row-level security on, and
--   revoked anon and authenticated. It never granted service_role. Every other
--   written table in either repository grants the role that writes it:
--   0001_research.sql grants service_role on both research tables, and
--   0002_app_profiles.sql and 0004_mvp_workspace.sql grant authenticated on
--   the four app tables. quiz_responses is the only table in KooS that grants
--   nobody.
--
--   A GRANT and a policy answer different questions, and the GRANT is asked
--   first. Row-level security decides which rows a role may see once it is
--   allowed to touch the table; the GRANT decides whether it may touch the
--   table at all. service_role has BYPASSRLS, so the policies were never the
--   obstacle. The missing grant was, and it fails before RLS is consulted.
--
--   The trailer on 0003_quiz_variant.sql says "No new policy and no new
--   grant", which was true and still missed this: no NEW grant was needed
--   because the original one was never there.
--
-- HOW IT SHOWED UP
--   Saving a quiz fails and the visitor is never told, by design: the quiz is
--   readable whether or not the row was kept. In the logs it is PostgREST
--   42501, "permission denied for table quiz_responses" — not the "new row
--   violates row-level security policy" wording that an RLS denial produces,
--   which is the tell.
--
-- VERIFIED 15 Dec 2026
--   Against a throwaway PostgreSQL 16.15 with the same roles CI builds
--   (anon, authenticated, service_role with BYPASSRLS). All seven existing
--   migrations applied clean, then, as service_role:
--
--     insert into staging.quiz_responses (...) -> permission denied for table
--     grant all on staging.quiz_responses to service_role;
--     insert into staging.quiz_responses (...) -> INSERT 0 1
--
--   Nothing else changed between the two inserts.
--
-- BOTH SCHEMAS ARE AFFECTED, NOT ONLY staging
--   The first reading of this was that Supabase's default privileges on the
--   public schema would have granted the table anyway, leaving only staging
--   broken. That was wrong, and the live database settled it on 15 Dec 2026:
--   service_role holds no INSERT on quiz_responses in public either. Whatever
--   created the table did not pick up those defaults.
--
--   So no quiz response has ever been written, in either schema, since the
--   quiz shipped. scripts/schema-check.sql in the private repository is what
--   reports this; run it before and after this file rather than reasoning
--   about what the platform might have done.
--
-- WHAT THIS DOES NOT CHANGE
--   RLS stays on with ZERO policies. anon and authenticated stay revoked, and
--   are revoked again below so this file is safe to apply on its own. The only
--   role that gains anything is the one that already bypasses RLS and already
--   holds the secret key.

do $$
declare
  target_schema text;
begin
  foreach target_schema in array array['public', 'staging']
  loop

    -- 0001_research.sql already grants this for both schemas. Repeated here so
    -- that applying this file alone is enough, and because a grant on a table
    -- in a schema the role cannot enter is no grant at all.
    execute format('grant usage on schema %I to service_role', target_schema);

    execute format('grant all on %I.quiz_responses to service_role', target_schema);

    -- Unchanged, and restated so that this file cannot be read as loosening
    -- anything. RLS with no policy already denies these two; revoking the
    -- grants means a policy added by mistake later still grants nothing.
    execute format('revoke all on %I.quiz_responses from anon, authenticated', target_schema);

  end loop;
end
$$;

-- Rollback, if it is ever wanted. It restores the broken state, so the only
-- reason to run it is to prove this file is what fixed the writes.
--
--   revoke all on public.quiz_responses  from service_role;
--   revoke all on staging.quiz_responses from service_role;
