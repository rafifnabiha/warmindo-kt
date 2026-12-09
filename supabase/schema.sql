-- Jalankan seluruh file ini di Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (type in ('income','expense')),
  category text not null,
  description text not null default '',
  amount numeric(14,2) not null check (amount > 0),
  transaction_date date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.inventory (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  category text not null default 'Bahan baku',
  quantity numeric(12,2) not null default 0 check (quantity >= 0),
  unit text not null default 'pcs',
  cost_price numeric(14,2) not null default 0 check (cost_price >= 0),
  min_stock numeric(12,2) not null default 0 check (min_stock >= 0),
  updated_at timestamptz not null default now()
);

alter table public.transactions enable row level security;
alter table public.inventory enable row level security;

drop policy if exists "Users manage own transactions" on public.transactions;
create policy "Users manage own transactions" on public.transactions
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage own inventory" on public.inventory;
create policy "Users manage own inventory" on public.inventory
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create index if not exists transactions_user_date_idx on public.transactions(user_id, transaction_date desc);
create index if not exists inventory_user_idx on public.inventory(user_id);
