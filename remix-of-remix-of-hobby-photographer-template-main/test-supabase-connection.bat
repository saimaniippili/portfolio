@echo off
echo ====================================================
echo     TEST SUPABASE CONNECTION
echo ====================================================
echo.
echo Testing your Supabase connection with the provided API key...
echo.
echo This will verify:
echo  - That your API key is valid
echo  - That the portfolio_data table exists
echo  - That your portfolio can connect to Supabase
echo.
echo Running test...
echo.
node test-supabase-connection.js
echo.
echo Test complete.
echo.
pause