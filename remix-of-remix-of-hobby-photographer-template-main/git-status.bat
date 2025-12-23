@echo off
echo ====================================================
echo     GIT STATUS CHECK
echo ====================================================
echo.
echo Checking the status of your Git repository...
echo.
cd /d "C:\Users\smipp\Desktop\portfolio\remix-of-remix-of-hobby-photographer-template-main"
git status
echo.
echo ====================================================
echo     FILES READY TO COMMIT
echo ====================================================
echo.
echo Modified files (M) and new files (?) that will be pushed:
echo.
git status --porcelain
echo.
echo ====================================================
echo     NEXT STEPS
echo ====================================================
echo.
echo To push these changes to GitHub:
echo 1. Double-click "update-git.bat" 
echo    OR
echo 2. Run these commands:
echo    git add .
echo    git commit -m "Add Supabase integration and deployment tools"
echo    git push origin master
echo.
pause