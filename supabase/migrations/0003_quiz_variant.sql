-- Record which split-test variant a visitor saw, on their quiz row.
-- Run once, in the Supabase SQL Editor. Idempotent: safe to re-run.
--
-- WHY THIS EXISTS WHEN THERE IS ALREADY AN ANALYTICS DASHBOARD
--   Two reasons, and the second is the one that matters.
--
--   1. Custom events are a paid feature on some Vercel plans. A test whose
--      result depends on a billing tier is a test that can stop reporting
--      without anybody changing anything.
--   2. A conversion rate held only in a third-party dashboard cannot be
--      re-asked a question of later. "Did variant B bring people who finished,
--      or just people who started?" is answerable in SQL against rows we
--      already keep, and is not answerable from an event count.
--
--   The data stays in the EU alongside the answers it describes, which the
--   privacy notice and the Article 30 record already cover.
--
-- WHAT THIS IS NOT
--   Not a per-visitor identifier. `variant` is one of two letters and says
--   nothing about anybody. It is the same letter for roughly half the people
--   who ever take the quiz.

do $$
declare
  target_schema text;
begin
  foreach target_schema in array array['public', 'staging']
  loop

    execute format($fmt$
      alter table %I.quiz_responses
        add column if not exists variant text;
    $fmt$, target_schema);

    execute format(
      'comment on column %I.quiz_responses.variant is %L',
      target_schema,
      'Which homepage split-test variant this visitor saw before starting, '
      'a or b. Two values across every row: it identifies nobody.'
    );

    -- Two letters, or nothing. A free text column is an invitation to put
    -- something else in it later, and this one sits beside relationship
    -- answers.
    execute format($fmt$
      alter table %I.quiz_responses
        drop constraint if exists quiz_responses_variant_check;
    $fmt$, target_schema);
    execute format($fmt$
      alter table %I.quiz_responses
        add constraint quiz_responses_variant_check
        check (variant is null or variant in ('a', 'b'));
    $fmt$, target_schema);

    -- Reporting groups by it. Without this every report is a seq scan.
    execute format($fmt$
      create index if not exists quiz_responses_variant_idx
        on %I.quiz_responses (variant)
        where variant is not null;
    $fmt$, target_schema);

  end loop;
end
$$;

-- No new policy and no new grant. quiz_responses keeps RLS on with ZERO
-- policies, so every role is denied and only the server's secret key writes.
--
-- Reading the result, once there is traffic:
--
--   select variant,
--          count(*)                                as started,
--          count(*) filter (where completed)       as completed,
--          round(100.0 * count(*) filter (where completed) / count(*), 1)
--            as completion_pct
--     from public.quiz_responses
--    where variant is not null
--    group by variant
--    order by variant;
