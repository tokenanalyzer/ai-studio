-- ============================================================
-- Ai Studio — Supabase Database Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 1. BLOGS TABLE
-- ---------------------------------------------------------------
create table if not exists blogs (
  id            uuid default gen_random_uuid() primary key,
  title         text not null,
  slug          text unique not null,
  content       text,
  excerpt       text,
  cover_image   text,
  author        text default 'Adil Hussain',
  published     boolean default false,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- Auto-update updated_at on row modification
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger blogs_updated_at
  before update on blogs
  for each row execute function update_updated_at_column();

-- Enable Row Level Security
alter table blogs enable row level security;

-- Public can read published blogs
create policy "Public can read published blogs"
  on blogs for select
  using (published = true);

-- Authenticated users (admins) have full access
create policy "Admins have full access to blogs"
  on blogs for all
  using (auth.role() = 'authenticated');


-- 2. LEADS TABLE
-- ---------------------------------------------------------------
create table if not exists leads (
  id              uuid default gen_random_uuid() primary key,
  name            text not null,
  email           text not null,
  whatsapp        text not null,
  project_details text,
  created_at      timestamptz default now()
);

-- Enable Row Level Security
alter table leads enable row level security;

-- Anyone can insert a new lead (for the contact form)
create policy "Anyone can submit a lead"
  on leads for insert
  with check (true);

-- Only authenticated users (admins) can view leads
create policy "Admins can view all leads"
  on leads for select
  using (auth.role() = 'authenticated');

-- Only authenticated users can delete leads
create policy "Admins can delete leads"
  on leads for delete
  using (auth.role() = 'authenticated');


-- 3. ADMIN USERS TABLE
-- ---------------------------------------------------------------
-- Note: Authentication is handled by Supabase Auth (auth.users).
-- This table stores additional metadata for admin accounts.
create table if not exists admin_users (
  id          uuid references auth.users(id) on delete cascade primary key,
  email       text unique not null,
  display_name text,
  created_at  timestamptz default now()
);

-- Enable Row Level Security
alter table admin_users enable row level security;

-- Admins can only see their own profile
create policy "Admins can view own profile"
  on admin_users for select
  using (auth.uid() = id);


-- ============================================================
-- SETUP INSTRUCTIONS
-- ============================================================
-- After running this SQL:
--
-- 1. Go to Supabase Dashboard → Authentication → Users
-- 2. Click "Add User" to create your admin account
--    (email: adilstudio428@gmail.com)
-- 3. Copy your Project URL and anon key from:
--    Settings → API
-- 4. In Replit, set these environment variables:
--    VITE_SUPABASE_URL  = https://your-project.supabase.co
--    VITE_SUPABASE_ANON_KEY = your-public-anon-key
-- ============================================================
