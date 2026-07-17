create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  submission_hash text not null unique,
  name text not null,
  email text not null,
  phone text,
  company text,
  service text not null,
  current_stage text not null,
  budget text not null,
  ad_budget text,
  timeline text not null,
  website text,
  business_goal text not null,
  message text not null,
  landing_page text,
  referral_source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  ip_hash text,
  email_status text not null default 'pending' check (email_status in ('pending','sent','failed')),
  notification_id text,
  confirmation_sent boolean not null default false,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;

-- No browser policies are created. The server route uses the service-role key.
create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_email_idx on public.leads (lower(email));
