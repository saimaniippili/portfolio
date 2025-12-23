#!/usr/bin/env node

// Simple deployment script for Netlify
// This script provides instructions for deploying to Netlify

console.log(`
====================================================
    PORTFOLIO DEPLOYMENT - NETLIFY
====================================================

INSTRUCTIONS FOR DEPLOYING TO NETLIFY:

1. Visit https://app.netlify.com/signup and create an account

2. Install the Netlify CLI (optional but recommended):
   Run in your terminal: npm install -g netlify-cli

3. If you installed the CLI, you can deploy with:
   a. Run: netlify login
   b. Run: netlify init
   c. Run: netlify deploy --prod

4. Manual Deployment (Alternative):
   a. Go to https://app.netlify.com/
   b. Click "New site from Git" or drag and drop your "dist" folder
   c. If dragging the folder:
      - Navigate to your project folder
      - Drag the entire "dist" folder onto the Netlify dashboard
      - Wait for deployment to complete

5. Your site will be live at a netlify.app subdomain
   Example: https://your-site-name.netlify.app

6. To use a custom domain:
   a. Go to your site settings in Netlify
   b. Click "Domain management"
   c. Add your custom domain
   d. Follow Netlify's DNS configuration instructions

====================================================
    DEPLOYMENT COMPLETE!
====================================================

Your portfolio is now ready for deployment. The dist folder
contains all necessary files for your live website.

Remember to:
- Backup your data using the admin panel export feature
- Test your deployed site thoroughly
- Update any absolute URLs in your content if needed

For support, visit: https://www.netlify.com/support
`);
