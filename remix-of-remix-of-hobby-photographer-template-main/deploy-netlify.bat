@echo off
echo ====================================================
echo     PORTFOLIO DEPLOYMENT - NETLIFY
echo ====================================================
echo.
echo INSTRUCTIONS FOR DEPLOYING TO NETLIFY:
echo.
echo 1. Visit https://app.netlify.com/signup and create an account
echo.
echo 2. Install the Netlify CLI (optional but recommended^):
echo    Run in your terminal: npm install -g netlify-cli
echo.
echo 3. If you installed the CLI, you can deploy with:
echo    a. Run: netlify login
echo    b. Run: netlify init
echo    c. Run: netlify deploy --prod
echo.
echo 4. Manual Deployment (Alternative^):
echo    a. Go to https://app.netlify.com/
echo    b. Click "New site from Git" or drag and drop your "dist" folder
echo    c. If dragging the folder:
echo       - Navigate to your project folder
echo       - Drag the entire "dist" folder onto the Netlify dashboard
echo       - Wait for deployment to complete
echo.
echo 5. Your site will be live at a netlify.app subdomain
echo    Example: https://your-site-name.netlify.app
echo.
echo 6. To use a custom domain:
echo    a. Go to your site settings in Netlify
echo    b. Click "Domain management"
echo    c. Add your custom domain
echo    d. Follow Netlify's DNS configuration instructions
echo.
echo ====================================================
echo     DEPLOYMENT COMPLETE!
echo ====================================================
echo.
echo Your portfolio is now ready for deployment. The dist folder
echo contains all necessary files for your live website.
echo.
echo Remember to:
echo - Backup your data using the admin panel export feature
echo - Test your deployed site thoroughly
echo - Update any absolute URLs in your content if needed
echo.
echo For support, visit: https://www.netlify.com/support
echo.
pause