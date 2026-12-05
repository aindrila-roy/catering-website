-- Shree Rajasthan Caterers — Supabase PostgreSQL Schema & RLS Policies
-- Run this script in your Supabase SQL Editor.

create extension if not exists pgcrypto;

-- Helper function for automatic updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Admin Users (links Supabase Auth users to admin access)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin' check (role in ('admin', 'superadmin')),
  created_at timestamptz not null default now()
);

-- Helper to check whether the current authenticated user is an admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

-- 2. Business Info (single-row configuration managed from Admin)
create table if not exists public.business_info (
  id integer primary key default 1 check (id = 1),
  business_name text not null default 'Shree Rajasthan Caterers',
  tagline text not null default 'Authentic Taste • VVIP Service',
  contact_person text not null default 'Vaishnav Shubham',
  phone text not null default '+91 87339 19893',
  whatsapp_number text not null default '+918733919893',
  instagram_url text not null default 'https://www.instagram.com/chef_shravankumar/',
  established_year text not null default '1972',
  verified_address text,
  google_maps_embed_url text,
  about_story text not null,
  chef_bio text not null,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_business_info_updated_at on public.business_info;
create trigger trg_business_info_updated_at
  before update on public.business_info
  for each row execute function public.set_updated_at();

-- 3. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null,
  description text not null,
  highlights jsonb not null default '[]'::jsonb,
  image_url text not null default '/images/event-buffet.jpg',
  is_featured boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- 4. Menu Items
create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  category text not null check (
    category in (
      'Vegetarian',
      'Non-Vegetarian',
      'Rajasthani Special',
      'Starters',
      'Main Course',
      'Desserts',
      'Beverages'
    )
  ),
  dietary_type text not null default 'Veg' check (dietary_type in ('Veg', 'Non-Veg')),
  image_url text,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_menu_items_category on public.menu_items(category, sort_order);

drop trigger if exists trg_menu_items_updated_at on public.menu_items;
create trigger trg_menu_items_updated_at
  before update on public.menu_items
  for each row execute function public.set_updated_at();

-- 5. Gallery Images
create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null default '',
  category text not null check (
    category in ('Food Gallery', 'Wedding Buffet', 'Catering Arrangements', 'Event Photography')
  ),
  image_url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_gallery_category on public.gallery_images(category, sort_order);

-- 6. Packages (customisable tiers without fabricated prices)
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text not null,
  description text not null,
  inclusions jsonb not null default '[]'::jsonb,
  ideal_for text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_packages_updated_at on public.packages;
create trigger trg_packages_updated_at
  before update on public.packages
  for each row execute function public.set_updated_at();

-- 7. Enquiries / Bookings
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  enquiry_code text not null unique,
  customer_name text not null,
  phone text not null,
  email text,
  event_type text not null,
  event_date date not null,
  guest_count integer not null check (guest_count >= 1 and guest_count <= 50000),
  event_location text not null,
  diet_preference text not null check (
    diet_preference in ('Pure Vegetarian', 'Non-Vegetarian', 'Both Veg & Non-Veg')
  ),
  budget_range text,
  additional_requirements text,
  package_interest text,
  status text not null default 'new' check (status in ('new', 'pending', 'confirmed', 'cancelled')),
  admin_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status_created on public.enquiries(status, created_at desc);
create index if not exists idx_enquiries_duplicate_check on public.enquiries(phone, event_date, event_type);

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================
alter table public.admin_users enable row level security;
alter table public.business_info enable row level security;
alter table public.services enable row level security;
alter table public.menu_items enable row level security;
alter table public.gallery_images enable row level security;
alter table public.packages enable row level security;
alter table public.enquiries enable row level security;

-- admin_users: authenticated users can inspect only their own row
drop policy if exists "admin_users_select_self" on public.admin_users;
create policy "admin_users_select_self"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid());

-- Public read access for catalog & business info; admin write access
drop policy if exists "business_info_public_read" on public.business_info;
create policy "business_info_public_read"
  on public.business_info for select
  to anon, authenticated
  using (true);

drop policy if exists "business_info_admin_write" on public.business_info;
create policy "business_info_admin_write"
  on public.business_info for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "services_public_read" on public.services;
create policy "services_public_read"
  on public.services for select
  to anon, authenticated
  using (true);

drop policy if exists "services_admin_write" on public.services;
create policy "services_admin_write"
  on public.services for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "menu_items_public_read" on public.menu_items;
create policy "menu_items_public_read"
  on public.menu_items for select
  to anon, authenticated
  using (true);

drop policy if exists "menu_items_admin_write" on public.menu_items;
create policy "menu_items_admin_write"
  on public.menu_items for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "gallery_public_read" on public.gallery_images;
create policy "gallery_public_read"
  on public.gallery_images for select
  to anon, authenticated
  using (true);

drop policy if exists "gallery_admin_write" on public.gallery_images;
create policy "gallery_admin_write"
  on public.gallery_images for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "packages_public_read" on public.packages;
create policy "packages_public_read"
  on public.packages for select
  to anon, authenticated
  using (true);

drop policy if exists "packages_admin_write" on public.packages;
create policy "packages_admin_write"
  on public.packages for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Enquiries: public can insert new enquiries (status must remain 'new'), only admins can read/update/delete
drop policy if exists "enquiries_public_insert" on public.enquiries;
create policy "enquiries_public_insert"
  on public.enquiries for insert
  to anon, authenticated
  with check (status = 'new');

drop policy if exists "enquiries_admin_select" on public.enquiries;
create policy "enquiries_admin_select"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

drop policy if exists "enquiries_admin_update" on public.enquiries;
create policy "enquiries_admin_update"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "enquiries_admin_delete" on public.enquiries;
create policy "enquiries_admin_delete"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin());
