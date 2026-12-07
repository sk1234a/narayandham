-- Supabase Dashboard > SQL Editor > New query > paste all > Run
create extension if not exists "pgcrypto";
create table if not exists site_settings(key text primary key, value text default '');
create table if not exists slides(id uuid primary key default gen_random_uuid(), title text, subtitle text, image_url text, sort int default 0, active boolean default true, created_at timestamptz default now());
create table if not exists videos(id uuid primary key default gen_random_uuid(), title text, url text not null, is_active boolean default true, created_at timestamptz default now());
create table if not exists properties(id uuid primary key default gen_random_uuid(), title text not null, type text default 'villa', plot_no text, size_sq_yd numeric, area_sqft numeric, bedrooms int, price numeric, status text default 'available', description text, image_url text, featured boolean default false, sort int default 0, created_at timestamptz default now());
create table if not exists leads(id uuid primary key default gen_random_uuid(), name text, phone text, email text, message text, created_at timestamptz default now());

alter table site_settings enable row level security; alter table slides enable row level security;
alter table videos enable row level security; alter table properties enable row level security; alter table leads enable row level security;

do $$ declare t text; begin
 foreach t in array array['site_settings','slides','videos','properties'] loop
  execute format('drop policy if exists "public read" on %I', t);
  execute format('create policy "public read" on %I for select using (true)', t);
  execute format('drop policy if exists "admin all" on %I', t);
  execute format('create policy "admin all" on %I for all to authenticated using (true) with check (true)', t);
 end loop; end $$;
drop policy if exists "anyone can send enquiry" on leads; create policy "anyone can send enquiry" on leads for insert with check (true);
drop policy if exists "admin leads" on leads; create policy "admin leads" on leads for all to authenticated using (true) with check (true);

-- Storage bucket for images/videos
insert into storage.buckets(id,name,public) values('media','media',true) on conflict (id) do nothing;
drop policy if exists "media read" on storage.objects; create policy "media read" on storage.objects for select using (bucket_id='media');
drop policy if exists "media admin write" on storage.objects; create policy "media admin write" on storage.objects for all to authenticated using (bucket_id='media') with check (bucket_id='media');

-- Seed data from price list (12-10-2026)
insert into properties(title,type,size_sq_yd,area_sqft,bedrooms,price,status,description,featured,sort) values
('3 BHK Independent Villa (80 Gaj)','villa',80,1530,3,8415000,'available','Double storey, 3 bedrooms, 3 toilets, private car parking, terrace and modular kitchen. Rs 5,500/sq.ft.',true,1),
('Residential Plot (60 Sq.Yd. min)','plot',60,540,null,3000000,'available','Plots at Rs 50,000 per sq.yd. Corner plots carry 7.5% PLC.',true,2),
('Villa Plot 80 Sq.Yd. (20 x 36 ft)','plot',80,720,null,4000000,'available','Plot only at Rs 50,000/sq.yd. Build the villa later or buy as plot + construction.',true,3);
insert into slides(title,subtitle,sort) values
('3 BHK villas in Greater Noida West','Sector 12, Sunpura. Gated society with 24x7 security.',1),
('Plots from 60 sq.yd.','Wide 22 ft roads, mainline sewage, water and electricity.',2);
insert into site_settings(key,value) values('live_on','false') on conflict do nothing;
-- AFTER running: Authentication > Users > Add user (admin email + password). Then Authentication > Sign In / Providers > Email > turn OFF "Allow new users to sign up".
