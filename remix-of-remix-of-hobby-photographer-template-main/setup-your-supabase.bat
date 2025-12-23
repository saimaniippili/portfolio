@echo off
echo ====================================================
echo     CONFIGURE YOUR EXISTING SUPABASE PROJECT
echo ====================================================
echo.
echo You've already created a Supabase project. Let's configure it for your portfolio:
echo.
echo PROJECT URL: https://supabase.com/dashboard/project/glrerhowlsigpdiksavq
echo.
echo STEPS TO CONFIGURE YOUR PROJECT:
echo.
echo 1. Visit your project dashboard:
echo    https://supabase.com/dashboard/project/glrerhowlsigpdiksavq
echo.
echo 2. SET UP THE DATABASE TABLE:
echo    a. In the left sidebar, click "SQL Editor"
echo    b. Click "New query"
echo    c. Copy and paste the following SQL code:
echo.
echo ------ COPY FROM BELOW THIS LINE ------
echo -- Create portfolio_data table for storing portfolio content
echo create table if not exists portfolio_data ^(
echo   key text primary key,
echo   data jsonb not null,
echo   updated_at timestamp with time zone default now^(^)
echo ^);
echo.
echo -- Enable RLS ^(Row Level Security^)
echo alter table portfolio_data enable row level security;
echo.
echo -- Create policy to allow read access for everyone
echo create policy "Allow read access for portfolio data"
echo   on portfolio_data for select
echo   using ^(true^);
echo.
echo -- Create policy to allow insert/update access for authenticated users
echo create policy "Allow insert/update access for authenticated users"
echo   on portfolio_data for all
echo   using ^(auth.role^(^) = 'authenticated'^);
echo.
echo -- Grant permissions
echo grant select on table portfolio_data to anon;
echo grant all on table portfolio_data to authenticated;
echo.
echo -- Insert default data if not exists
echo insert into portfolio_data ^(key, data^)
echo values 
echo   ^('profile', '{}'^),
echo   ^('projects', '[]'^)
echo on conflict ^(key^) do nothing;
echo ------ COPY TO ABOVE THIS LINE ------
echo.
echo    d. Click "Run" to execute the query
echo.
echo 3. ENABLE EMAIL AUTHENTICATION:
echo    a. In the left sidebar, click "Authentication"
echo    b. Click "Settings" tab
echo    c. Find "Email Confirmations" and enable "Enable email confirmations"
echo    d. Save the settings
echo.
echo 4. GET YOUR API KEYS:
echo    a. In the left sidebar, click "Project Settings"
echo    b. Click "API"
echo    c. Copy your "Project URL" and "anon" key ^(public key^)
echo.
echo 5. CONFIGURE YOUR HOSTING ENVIRONMENT:
echo    When you deploy your site, set these environment variables:
echo    - VITE_SUPABASE_URL = https://glrerhowlsigpdiksavq.supabase.co
echo    - VITE_SUPABASE_PUBLISHABLE_KEY = sb_publishable_u5HjSE-cnekjORHwEdP00g_X30Iy-n-
echo.
echo ====================================================
echo     SETUP COMPLETE!
echo ====================================================
echo.
echo After completing these steps, your portfolio will:
echo - Store data in your Supabase database
echo - Allow real-time updates through the admin panel
echo - Persist changes across all users and devices
echo - Work seamlessly with your deployed site
echo.
pause