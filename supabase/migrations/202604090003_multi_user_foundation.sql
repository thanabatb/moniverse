create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  currency_code text not null default 'THB',
  locale text not null default 'th-TH',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.transactions add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.subscriptions add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.setup_profiles add column if not exists user_id uuid references auth.users(id) on delete cascade;

alter table public.setup_profiles
  drop constraint if exists setup_profiles_setup_key_key;
drop index if exists setup_profiles_setup_key_idx;

create index if not exists transactions_user_id_idx on public.transactions (user_id);
create index if not exists subscriptions_user_id_idx on public.subscriptions (user_id);
create unique index if not exists setup_profiles_user_id_unique_idx
  on public.setup_profiles (user_id)
  where user_id is not null;

alter table public.profiles enable row level security;
alter table public.transactions enable row level security;
alter table public.subscriptions enable row level security;
alter table public.setup_profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "transactions_select_own" on public.transactions;
create policy "transactions_select_own"
  on public.transactions
  for select
  using (auth.uid() = user_id);

drop policy if exists "transactions_insert_own" on public.transactions;
create policy "transactions_insert_own"
  on public.transactions
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "transactions_update_own" on public.transactions;
create policy "transactions_update_own"
  on public.transactions
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "transactions_delete_own" on public.transactions;
create policy "transactions_delete_own"
  on public.transactions
  for delete
  using (auth.uid() = user_id);

drop policy if exists "subscriptions_select_own" on public.subscriptions;
create policy "subscriptions_select_own"
  on public.subscriptions
  for select
  using (auth.uid() = user_id);

drop policy if exists "subscriptions_insert_own" on public.subscriptions;
create policy "subscriptions_insert_own"
  on public.subscriptions
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "subscriptions_update_own" on public.subscriptions;
create policy "subscriptions_update_own"
  on public.subscriptions
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "subscriptions_delete_own" on public.subscriptions;
create policy "subscriptions_delete_own"
  on public.subscriptions
  for delete
  using (auth.uid() = user_id);

drop policy if exists "setup_profiles_select_own" on public.setup_profiles;
create policy "setup_profiles_select_own"
  on public.setup_profiles
  for select
  using (auth.uid() = user_id);

drop policy if exists "setup_profiles_insert_own" on public.setup_profiles;
create policy "setup_profiles_insert_own"
  on public.setup_profiles
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "setup_profiles_update_own" on public.setup_profiles;
create policy "setup_profiles_update_own"
  on public.setup_profiles
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "setup_profiles_delete_own" on public.setup_profiles;
create policy "setup_profiles_delete_own"
  on public.setup_profiles
  for delete
  using (auth.uid() = user_id);
