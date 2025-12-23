@echo off
echo ====================================================
echo     CREATE DATABASE TABLES IN SUPABASE
echo ====================================================
echo.
echo It looks like the database tables haven't been created yet. Let's fix that!
echo.
echo STEPS TO CREATE TABLES:
echo.
echo 1. Visit your Supabase dashboard:
echo    https://supabase.com/dashboard/project/glrerhowlsigpdiksavq
echo.
echo 2. Open the SQL Editor:
echo    - In the left sidebar, click "SQL Editor"
echo    - Click "New query"
echo.
echo 3. Copy and paste this SQL code:
echo.
echo ------ COPY FROM BELOW THIS LINE ------
echo -- Create portfolio_data table for storing portfolio content
echo CREATE TABLE IF NOT EXISTS portfolio_data ^(
echo   key TEXT PRIMARY KEY,
echo   data JSONB NOT NULL,
echo   updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW^(^)
echo ^);
echo.
echo -- Enable RLS ^(Row Level Security^)
echo ALTER TABLE portfolio_data ENABLE ROW LEVEL SECURITY;
echo.
echo -- Create policy to allow read access for everyone
echo CREATE POLICY "Allow read access for portfolio data"
echo   ON portfolio_data FOR SELECT
echo   USING ^(true^);
echo.
echo -- Create policy to allow insert/update access for authenticated users
echo CREATE POLICY "Allow insert/update access for authenticated users"
echo   ON portfolio_data FOR ALL
echo   USING ^(auth.role^(^) = 'authenticated'^);
echo.
echo -- Grant permissions
echo GRANT SELECT ON TABLE portfolio_data TO anon;
echo GRANT ALL ON TABLE portfolio_data TO authenticated;
echo.
echo -- Insert default data if not exists
echo INSERT INTO portfolio_data ^(key, data^)
echo VALUES 
echo   ^('profile', '{}'::jsonb^),
echo   ^('projects', '[]'::jsonb^)
echo ON CONFLICT ^(key^) DO NOTHING;
echo ------ COPY TO ABOVE THIS LINE ------
echo.
echo 4. Run the query:
echo    - Click the "Run" button
echo    - You should see a success message
echo.
echo AFTER CREATING TABLES:
echo.
echo 1. Enable Email Authentication:
echo    - In the left sidebar, click "Authentication"
echo    - Click "Settings" tab
echo    - Enable "Email Confirmations"
echo    - Save the settings
echo.
echo 2. Your Environment Variables are already set:
echo    VITE_SUPABASE_URL=https://glrerhowlsigpdiksavq.supabase.co
echo    VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_u5HjSE-cnekjORHwEdP00g_X30Iy-n-
echo.
echo All set! Your portfolio will now work with real-time data persistence.
echo.
pause