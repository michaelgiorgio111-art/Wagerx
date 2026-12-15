-- Apply in a Supabase project after creating the project.
create extension if not exists pgcrypto;

create table if not exists public.picks (
  id uuid primary key default gen_random_uuid(),
  event_key text not null,
  sport text not null check (sport in ('NFL','NBA','UFC','MLB','NHL','SOCCER','NCAAF','NCAAB')),
  event_name text not null,
  market text not null,
  selection text not null,
  american_odds integer not null,
  model_probability numeric not null check (model_probability > 0 and model_probability < 1),
  expected_value numeric not null,
  analysis jsonb not null,
  source_snapshot_at timestamptz not null,
  published_at timestamptz not null default now(),
  result text not null default 'pending' check (result in ('pending','win','loss','push','void')),
  graded_at timestamptz,
  unique(event_key, market, selection, published_at)
);

create index if not exists picks_published_at_idx on public.picks(published_at desc);
create index if not exists picks_sport_result_idx on public.picks(sport, result);

-- Keep service-role credentials server-side only. Do not expose them in browser code.
alter table public.picks enable row level security;

-- Public read policy is intentionally omitted. Add it only after deciding
-- which picks are public and which require a paid membership.
