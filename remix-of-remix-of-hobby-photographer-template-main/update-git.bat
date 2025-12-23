@echo off
echo ====================================================
echo     UPDATE YOUR GIT REPOSITORY
echo ====================================================
echo.
echo This script will update your GitHub repository with the latest changes.
echo.
echo Repository: https://github.com/saimaniippili/personal-portfolio.git
echo Branch: master
echo.
echo STEPS:
echo 1. Adding all files...
cd /d "C:\Users\smipp\Desktop\portfolio\remix-of-remix-of-hobby-photographer-template-main"
git add .
echo.
echo 2. Creating commit...
git commit -m "Update: Added Supabase integration and deployment files"
echo.
echo 3. Pushing to GitHub...
echo    Note: You may be prompted for your GitHub credentials
git push origin master
echo.
echo ====================================================
echo     UPDATE COMPLETE!
echo ====================================================
echo.
echo Your repository has been updated with the latest changes.
echo Visit: https://github.com/saimaniippili/personal-portfolio
echo.
pause