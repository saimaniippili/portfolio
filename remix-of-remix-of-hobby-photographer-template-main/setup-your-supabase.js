#!/usr/bin/env node

console.log(`
====================================================
    CONFIGURE YOUR EXISTING SUPABASE PROJECT
====================================================

You've already created a Supabase project. Let's configure it for your portfolio:

PROJECT URL: https://supabase.com/dashboard/project/glrerhowlsigpdiksavq

STEPS TO CONFIGURE YOUR PROJECT:

1. Visit your project dashboard:
   https://supabase.com/dashboard/project/glrerhowlsigpdiksavq

2. SET UP THE DATABASE TABLE:
   a. In the left sidebar, click "SQL Editor"
   b. Click "New query"
   c. Copy and paste the following SQL code:
   
------ COPY FROM BELOW THIS LINE ------
-- Create portfolio_data table for storing portfolio content
create table if not exists portfolio_data (
  key text primary key,
  data jsonb not null,
  updated_at timestamp with time zone default now()
);

-- Enable RLS (Row Level Security)
alter table portfolio_data enable row level security;

-- Create policy to allow read access for everyone
create policy "Allow read access for portfolio data"
  on portfolio_data for select
  using (true);

-- Create policy to allow insert/update access for authenticated users
create policy "Allow insert/update access for authenticated users"
  on portfolio_data for all
  using (auth.role() = 'authenticated');

-- Grant permissions
grant select on table portfolio_data to anon;
grant all on table portfolio_data to authenticated;

-- Insert default data if not exists
insert into portfolio_data (key, data)
values 
  ('profile', '{}'),
  ('projects', '[]')
on conflict (key) do nothing;
------ COPY TO ABOVE THIS LINE ------

   d. Click "Run" to execute the query

3. ENABLE EMAIL AUTHENTICATION:
   a. In the left sidebar, click "Authentication"
   b. Click "Settings" tab
   c. Find "Email Confirmations" and enable "Enable email confirmations"
   d. Save the settings

4. GET YOUR API KEYS:
   a. In the left sidebar, click "Project Settings"
   b. Click "API"
   c. Copy your "Project URL" and "anon" key (public key)

5. CONFIGURE YOUR HOSTING ENVIRONMENT:
   When you deploy your site, set these environment variables:
   - VITE_SUPABASE_URL = https://glrerhowlsigpdiksavq.supabase.co
   - VITE_SUPABASE_PUBLISHABLE_KEY = sb_publishable_u5HjSE-cnekjORHwEdP00g_X30Iy-n-

====================================================
    SETUP COMPLETE!
====================================================

After completing these steps, your portfolio will:
- Store data in your Supabase database
- Allow real-time updates through the admin panel
- Persist changes across all users and devices
- Work seamlessly with your deployed site

`);