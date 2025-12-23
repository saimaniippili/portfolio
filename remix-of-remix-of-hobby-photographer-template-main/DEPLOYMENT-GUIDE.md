# Portfolio Deployment Guide

## Overview
Your portfolio is ready for deployment! The project has been successfully built and all necessary files are in the `dist` folder.

## Deployment Options

### Option 1: Deploy with Lovable (Recommended for beginners)
Since this project was created with Lovable, the easiest way to deploy is through their platform:

1. Visit your Lovable project: https://lovable.dev/projects/6fd12b81-631e-49d3-83b3-86e8b3fab3ae
2. Click on "Share" → "Publish"
3. Follow the prompts to deploy your site

### Option 2: Manual Deployment (For advanced users)

#### Prerequisites
- A hosting provider account (Netlify, Vercel, GitHub Pages, etc.)

#### Steps:

1. **Ensure your data is backed up**:
   - Go to your admin panel at `/admin`
   - Export your current portfolio data using the "Export Data" button
   - Save the downloaded JSON file for backup

2. **Deploy the `dist` folder**:
   - The `dist` folder contains all files needed for deployment
   - Upload the entire contents of the `dist` folder to your hosting provider

3. **Set up Supabase for real-time data persistence**:
   - Your portfolio now supports server-side data storage using Supabase
   - This allows real-time changes to persist across all users and devices
   - If you already have a Supabase project (like glrerhowlsigpdiksavq), use `setup-your-supabase.bat`
   - Otherwise, follow the Supabase setup instructions below

4. **Popular deployment platforms**:

##### Netlify:
1. Sign up at https://netlify.com
2. Drag and drop the `dist` folder to Netlify's deployment area
3. Your site will be live immediately

##### Vercel:
1. Sign up at https://vercel.com
2. Install Vercel CLI: `npm i -g vercel`
3. Run `vercel` in your project directory
4. Follow the prompts to deploy

##### GitHub Pages:
1. Create a new repository on GitHub
2. Push your project to GitHub
3. In repository settings, enable GitHub Pages from the `/docs` folder or root
4. For a custom domain, add a `CNAME` file with your domain name

## Setting Up Your Existing Supabase Project

Since you already have a Supabase project (glrerhowlsigpdiksavq), you can configure it directly:

1. **Double-click** `setup-your-supabase.bat` for step-by-step instructions
2. **Visit your project dashboard**: https://supabase.com/dashboard/project/glrerhowlsigpdiksavq
3. **Run the database migration** using the SQL code provided in the script
4. **Enable email authentication** in your project settings
5. **Get your API keys** from Project Settings → API

## Setting Up a New Supabase Project (Alternative)

### Step 1: Create a Supabase Account
1. Go to https://supabase.com
2. Sign up for a free account
3. Create a new project

### Step 2: Apply Database Migration
1. In your Supabase project dashboard, go to SQL Editor
2. Copy the contents of `supabase/migrations/20251221201500_create_portfolio_data_table.sql`
3. Paste it into the SQL Editor and run it

### Step 3: Configure Authentication
1. Go to Authentication → Settings in your Supabase dashboard
2. Enable Email signup
3. Set up a secure password policy

### Step 4: Update Environment Variables
After deployment, you'll need to set these environment variables in your hosting provider:
- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Your Supabase anon key

You can find these values in your Supabase project settings → API

## Important Notes

### Data Persistence
- Your portfolio data is now stored in Supabase database
- Changes made in the admin panel will persist across all users and devices
- LocalStorage is used as a backup/fallback

### Custom Domain
If you want to use a custom domain:
1. Purchase a domain from a registrar (Namecheap, GoDaddy, etc.)
2. Configure DNS settings according to your hosting provider's instructions
3. Update domain settings in your hosting provider's dashboard

### Updating Your Portfolio
To make changes after deployment:
1. Make changes using the admin panel (available at `/admin` on your deployed site)
2. Changes are automatically saved to Supabase
3. For major updates, rebuild and redeploy the project: `npm run build`

## Troubleshooting

### Missing Assets
If images or assets aren't loading:
- Ensure all file paths in your data are correct
- Use absolute URLs for external images
- Check browser console for 404 errors

### Admin Panel Access
- The admin panel is available at `/admin` on your deployed site
- Remember the password you set (default is usually "admin")

### Supabase Connection Issues
- Verify your environment variables are correctly set
- Check Supabase project settings for correct API keys
- Ensure the database migration was applied successfully

## Support
If you encounter issues:
1. Check the browser console for errors
2. Verify all asset URLs are accessible
3. Ensure your hosting provider supports SPA routing (if using client-side routing)

Your portfolio is now ready to showcase your work to the world with real-time data persistence!