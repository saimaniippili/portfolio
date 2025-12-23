#!/usr/bin/env node

// Simple Supabase setup helper
// This script provides instructions for setting up Supabase

console.log(`
====================================================
    SUPABASE SETUP INSTRUCTIONS
====================================================

To enable real-time data persistence for your portfolio:

1. CREATE A SUPABASE ACCOUNT:
   a. Visit https://supabase.com
   b. Sign up for a free account
   c. Create a new project

2. APPLY DATABASE MIGRATION:
   a. In your Supabase project dashboard, go to SQL Editor
   b. Copy the contents of this file:
      supabase/migrations/20251221201500_create_portfolio_data_table.sql
   c. Paste it into the SQL Editor and click "Run"

3. CONFIGURE AUTHENTICATION:
   a. Go to Authentication → Settings in your Supabase dashboard
   b. Enable Email signup
   c. Set up a secure password policy

4. GET YOUR API KEYS:
   a. Go to Project Settings → API
   b. Copy your Project URL and anon key

5. CONFIGURE YOUR HOSTING PROVIDER:
   After deploying your site, set these environment variables:
   - VITE_SUPABASE_URL = [Your Project URL]
   - VITE_SUPABASE_PUBLISHABLE_KEY = [Your anon key]

====================================================
    SETUP COMPLETE!
====================================================

With Supabase configured, your portfolio will:
- Persist data across all users and devices
- Allow real-time updates through the admin panel
- Automatically sync changes to the database
- Fall back to localStorage if offline

For support, visit: https://supabase.com/docs
`);
