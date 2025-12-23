@echo off
echo ====================================================
echo     SUPABASE SETUP INSTRUCTIONS
echo ====================================================
echo.
echo To enable real-time data persistence for your portfolio:
echo.
echo 1. CREATE A SUPABASE ACCOUNT:
echo    a. Visit https://supabase.com
echo    b. Sign up for a free account
echo    c. Create a new project
echo.
echo 2. APPLY DATABASE MIGRATION:
echo    a. In your Supabase project dashboard, go to SQL Editor
echo    b. Copy the contents of this file:
echo       supabase/migrations/20251221201500_create_portfolio_data_table.sql
echo    c. Paste it into the SQL Editor and click "Run"
echo.
echo 3. CONFIGURE AUTHENTICATION:
echo    a. Go to Authentication → Settings in your Supabase dashboard
echo    b. Enable Email signup
echo    c. Set up a secure password policy
echo.
echo 4. GET YOUR API KEYS:
echo    a. Go to Project Settings → API
echo    b. Copy your Project URL and anon key
echo.
echo 5. CONFIGURE YOUR HOSTING PROVIDER:
echo    After deploying your site, set these environment variables:
echo    - VITE_SUPABASE_URL = [Your Project URL]
echo    - VITE_SUPABASE_PUBLISHABLE_KEY = [Your anon key]
echo.
echo ====================================================
echo     SETUP COMPLETE!
echo ====================================================
echo.
echo With Supabase configured, your portfolio will:
echo - Persist data across all users and devices
echo - Allow real-time updates through the admin panel
echo - Automatically sync changes to the database
echo - Fall back to localStorage if offline
echo.
echo For support, visit: https://supabase.com/docs
echo.
pause