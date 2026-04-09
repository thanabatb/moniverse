create table if not exists public.setup_profiles (
  id uuid primary key default gen_random_uuid(),
  setup_key text not null unique default 'default',
  primary_income numeric(12, 2) not null default 0,
  working_days integer not null default 0,
  withholding_rate numeric(5, 4) not null default 0.03,
  other_incomes jsonb not null default '[]'::jsonb,
  planned_expenses jsonb not null default '[]'::jsonb,
  total_after_withholding numeric(12, 2) not null default 0,
  total_expense numeric(12, 2) not null default 0,
  estimated_remaining numeric(12, 2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists setup_profiles_setup_key_idx
  on public.setup_profiles (setup_key);
