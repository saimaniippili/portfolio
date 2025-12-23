@echo off
echo ====================================================
echo     PUSH PROJECT TO GIT REPOSITORY
echo ====================================================
echo.
echo This script will help you push your portfolio project to GitHub.
echo.
echo Repository: https://github.com/saimaniippili/personal-portfolio.git
echo Branch: master
echo.
echo STEPS:
echo 1. Initializing Git repository...
cd /d "C:\Users\smipp\Desktop\portfolio\remix-of-remix-of-hobby-photographer-template-main"
git init
echo.
echo 2. Adding all files...
git add .
echo.
echo 3. Creating initial commit...
git commit -m "Initial commit: Portfolio project with Supabase integration"
echo.
echo 4. Setting up remote repository...
git branch -M master
git remote add origin https://github.com/saimaniippili/personal-portfolio.git
echo.
echo 5. Pushing to GitHub...
echo    Note: You may be prompted for your GitHub credentials
git push -u origin master
echo.
echo ====================================================
echo     PUSH COMPLETE!
echo ====================================================
echo.
echo Your project has been pushed to:
echo https://github.com/saimaniippili/personal-portfolio
echo.
echo Next steps:
echo 1. Visit the repository URL above to verify your files
echo 2. For future updates, use:
echo    git add .
echo    git commit -m "Description of changes"
echo    git push origin master
echo.
pause