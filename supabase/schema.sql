-- Copy and run this in your Supabase SQL Editor

-- Create the trades table
create table public.trades (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  pair text not null,
  type text not null,
  size numeric not null,
  entry_price numeric,
  qty numeric,
  leverage numeric,
  pnl numeric,
  notes text
);

-- Migration to remove columns
-- alter table public.trades drop column status;

-- Migration to add leverage column
-- alter table public.trades add column leverage numeric;

-- Enable RLS
alter table public.trades enable row level security;

-- Create policies (assuming single user demo for now, everyone can access)
create policy "Enable full access for all users" on public.trades
  for all using (true) with check (true);
