-- ============================================================
-- SIEGE BATTLES — Supabase Schema
-- Run this entire file in your Supabase SQL Editor
-- Dashboard → SQL Editor → New Query → Paste → Run
-- ============================================================

-- ── PROFILES ──────────────────────────────────────────────
create table if not exists profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  username      text,
  avatar_url    text,
  ceo_rank      text default 'Rookie',
  games_played  int  default 0,
  best_score    int  default 0,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ── GAME SESSIONS ─────────────────────────────────────────
create table if not exists game_sessions (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid references auth.users(id) on delete cascade,
  scenario_id   text not null,
  scenario_name text not null,
  difficulty    text not null default 'manager',
  score         int  not null default 0,
  market_share  int  not null default 0,
  revenue       int  not null default 0,
  morale        int  not null default 0,
  turns_data    jsonb,
  completed_at  timestamptz default now()
);

-- Index for leaderboard queries
create index if not exists idx_game_sessions_score on game_sessions(score desc);
create index if not exists idx_game_sessions_scenario on game_sessions(scenario_id, score desc);
create index if not exists idx_game_sessions_user on game_sessions(user_id, completed_at desc);
create index if not exists idx_game_sessions_weekly on game_sessions(completed_at, score desc);

-- ── FEEDBACK ──────────────────────────────────────────────
create table if not exists feedback (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid references auth.users(id) on delete set null,
  session_id    uuid references game_sessions(id) on delete set null,
  scenario_id   text,
  rating        int  check (rating between 1 and 5),
  comment       text,
  was_realistic boolean,
  created_at    timestamptz default now()
);

-- ── ANALYTICS EVENTS ──────────────────────────────────────
create table if not exists analytics_events (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id) on delete set null,
  event       text not null,
  payload     jsonb,
  created_at  timestamptz default now()
);

create index if not exists idx_analytics_event on analytics_events(event, created_at desc);

-- ── ROW LEVEL SECURITY ────────────────────────────────────

-- Profiles
alter table profiles enable row level security;
create policy "Public profiles are viewable by everyone"
  on profiles for select using (true);
create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

-- Game Sessions
alter table game_sessions enable row level security;
create policy "Anyone can view game sessions (leaderboard)"
  on game_sessions for select using (true);
create policy "Users can insert own sessions"
  on game_sessions for insert with check (auth.uid() = user_id);

-- Feedback
alter table feedback enable row level security;
create policy "Users can insert feedback"
  on feedback for insert with check (true);
create policy "Admins can view feedback"
  on feedback for select using (true);

-- Analytics
alter table analytics_events enable row level security;
create policy "Anyone can insert analytics"
  on analytics_events for insert with check (true);

-- ── HELPER FUNCTION: Update profile rank ─────────────────
create or replace function update_profile_after_game(
  p_user_id uuid,
  p_score   int
)
returns void as $$
declare
  v_games_played int;
  v_best_score   int;
  v_rank         text;
begin
  select games_played, best_score into v_games_played, v_best_score
  from profiles where id = p_user_id;

  v_games_played := coalesce(v_games_played, 0) + 1;
  v_best_score   := greatest(coalesce(v_best_score, 0), p_score);

  -- Rank logic
  v_rank := case
    when v_best_score >= 80 then 'Legend'
    when v_best_score >= 65 then 'CEO'
    when v_best_score >= 45 then 'Manager'
    else 'Rookie'
  end;

  update profiles set
    games_played = v_games_played,
    best_score   = v_best_score,
    ceo_rank     = v_rank,
    updated_at   = now()
  where id = p_user_id;
end;
$$ language plpgsql security definer;

-- ── LEADERBOARD VIEW ──────────────────────────────────────
create or replace view leaderboard_global as
select
  gs.id,
  gs.user_id,
  p.username,
  p.avatar_url,
  p.ceo_rank,
  gs.scenario_id,
  gs.scenario_name,
  gs.difficulty,
  gs.score,
  gs.market_share,
  gs.revenue,
  gs.completed_at,
  row_number() over (order by gs.score desc) as rank
from game_sessions gs
join profiles p on p.id = gs.user_id
order by gs.score desc
limit 100;

create or replace view leaderboard_weekly as
select
  gs.id,
  gs.user_id,
  p.username,
  p.avatar_url,
  p.ceo_rank,
  gs.scenario_id,
  gs.scenario_name,
  gs.difficulty,
  gs.score,
  gs.market_share,
  gs.revenue,
  gs.completed_at,
  row_number() over (order by gs.score desc) as rank
from game_sessions gs
join profiles p on p.id = gs.user_id
where gs.completed_at >= date_trunc('week', now())
order by gs.score desc
limit 100;
