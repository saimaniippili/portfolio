# Your Supabase Project Configuration

## Project Details
- **Project URL**: https://glrerhowlsigpdiksavq.supabase.co
- **Dashboard**: https://supabase.com/dashboard/project/glrerhowlsigpdiksavq

## Setup Instructions

### 1. Configure Your Database

1. Visit your project dashboard: https://supabase.com/dashboard/project/glrerhowlsigpdiksavq
2. In the left sidebar, click "SQL Editor"
3. Click "New query"
4. Copy and paste the following SQL code:

```sql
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
```

5. Click "Run" to execute the query

### 2. Enable Authentication

1. In the left sidebar, click "Authentication"
2. Click "Settings" tab
3. Find "Email Confirmations" and enable "Enable email confirmations"
4. Save the settings

### 3. Get Your API Keys

1. In the left sidebar, click "Project Settings"
2. Click "API"
3. Copy your:
   - **Project URL**: https://glrerhowlsigpdiksavq.supabase.co
   - **anon key** (public key): sb_publishable_u5HjSE-cnekjORHwEdP00g_X30Iy-n-

### 4. Environment Variables for Deployment

When you deploy your site, set these environment variables in your hosting provider:

```
VITE_SUPABASE_URL=https://glrerhowlsigpdiksavq.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_u5HjSE-cnekjORHwEdP00g_X30Iy-n-
```

## Verification

After completing these steps, your portfolio will:
- Store data in your Supabase database
- Allow real-time updates through the admin panel
- Persist changes across all users and devices
- Work seamlessly with your deployed site

## Troubleshooting

If you encounter any issues:
1. Double-check that you've run the SQL query
2. Verify your API keys are correct
3. Ensure email authentication is enabled
4. Check that your environment variables are set correctly in your hosting provider

## Still Having Issues?

If the tables aren't being created, check the `CREATE-TABLES-INSTRUCTIONS.md` file for additional troubleshooting steps.