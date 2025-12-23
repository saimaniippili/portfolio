# Welcome to your Lovable project

## Project info


## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/6fd12b81-631e-49d3-83b3-86e8b3fab3ae) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

### Option 1: Deploy with Lovable (Easiest)
Simply open [Lovable](https://lovable.dev/projects/6fd12b81-631e-49d3-83b3-86e8b3fab3ae) and click on Share -> Publish.

### Option 2: Manual Deployment with Real-Time Data Persistence
1. Build the project: `npm run build`
2. Deploy the `dist` folder to any static hosting service (Netlify, Vercel, GitHub Pages, etc.)
3. Set up Supabase for real-time data persistence (see `DEPLOYMENT-GUIDE.md`)
4. See `DEPLOYMENT-GUIDE.md` for detailed instructions

For Windows users, you can double-click `deploy-netlify.bat` for step-by-step deployment instructions.

## How can I push this project to Git?

This project is already connected to your GitHub repository:
https://github.com/saimaniippili/personal-portfolio.git

To update your repository with the latest changes:

**Windows Users**: Double-click `update-git.bat`

**Command Line Users**:
```bash
git add .
git commit -m "Update portfolio with latest changes"
git push origin master
```

Note: The default branch is `master`, not `main`.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

# ./tailwind-plus folder:

The tailwind-plus folder contains tailwind components and themes to be used as inspiration for the project. DO NOT REMOVE THE FOLDER UNLESS SPECIFICALLY TOLD TO DO SO