create extension if not exists "pgcrypto";

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  monthly_cost numeric(12, 2) not null,
  annual_cost numeric(12, 2),
  current_plan text not null check (current_plan in ('monthly', 'annual')),
  renewal_date date,
  is_essential boolean not null default false,
  source_transaction_name text,
  is_active boolean not null default true,
  last_detected_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  type text not null check (type in ('income', 'expense')),
  amount numeric(12, 2) not null,
  category text not null,
  name text not null,
  note text,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  is_recurring_candidate boolean not null default false,
  withholding_rate numeric(5, 4) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists transactions_date_idx on public.transactions (date desc);
create index if not exists transactions_type_idx on public.transactions (type);
create index if not exists transactions_category_idx on public.transactions (category);
create index if not exists transactions_subscription_id_idx on public.transactions (subscription_id);
create index if not exists subscriptions_name_idx on public.subscriptions (name);

