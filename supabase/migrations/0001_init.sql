-- DailyTrade Journal: core schema (profiles, trades, journal_entries) + RLS

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  avatar_url text,
  starting_balance numeric(14,2) not null default 0,
  currency text not null default 'IDR',
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.trades (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  instrument text not null,
  direction text not null check (direction in ('long', 'short')),
  entry_price numeric(18,8) not null,
  exit_price numeric(18,8),
  position_size numeric(18,8) not null,
  pnl numeric(14,2) not null,
  status text not null default 'closed' check (status in ('open', 'closed')),
  entry_time timestamptz not null,
  exit_time timestamptz,
  strategy_tag text,
  notes text,
  screenshot_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index trades_user_time_idx on public.trades (user_id, entry_time);

create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_date date not null default current_date,
  title text not null,
  content text not null,
  mood text check (mood in ('great', 'good', 'neutral', 'bad', 'terrible')),
  linked_trade_id uuid references public.trades(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index journal_user_date_idx on public.journal_entries (user_id, entry_date);

-- Auto-create a profile row whenever a new auth user signs up.
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$ language plpgsql security definer set search_path = public;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Row Level Security: every table is single-tenant-per-user.
alter table public.profiles enable row level security;
alter table public.trades enable row level security;
alter table public.journal_entries enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (id = auth.uid());
create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

create policy "trades_select_own" on public.trades
  for select using (user_id = auth.uid());
create policy "trades_insert_own" on public.trades
  for insert with check (user_id = auth.uid());
create policy "trades_update_own" on public.trades
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "trades_delete_own" on public.trades
  for delete using (user_id = auth.uid());

create policy "journal_select_own" on public.journal_entries
  for select using (user_id = auth.uid());
create policy "journal_insert_own" on public.journal_entries
  for insert with check (user_id = auth.uid());
create policy "journal_update_own" on public.journal_entries
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "journal_delete_own" on public.journal_entries
  for delete using (user_id = auth.uid());
