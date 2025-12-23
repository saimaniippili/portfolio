# How to Push This Project to Git

This guide will help you push your portfolio project to your GitHub repository.

## Prerequisites
    
1. **Git installed** on your computer
2. **GitHub account** (already set up for your project)
3. **Repository URL**: https://github.com/saimaniippili/personal-portfolio.git
4. **Default branch name**: master (not main)

## Method 1: Push to Existing Repository (Recommended)

If you want to push to your existing repository at https://github.com/saimaniippili/personal-portfolio.git:

### Step 1: Initialize Git (if not already done)
```bash
cd "C:\Users\smipp\Desktop\portfolio\remix-of-remix-of-hobby-photographer-template-main"
git init
```

### Step 2: Add all files to Git
```bash
git add .
```

### Step 3: Make initial commit
```bash
git commit -m "Initial commit: Portfolio project with Supabase integration"
```

### Step 4: Add remote origin
```bash
git remote add origin https://github.com/saimaniippili/personal-portfolio.git
```

### Step 5: Push to GitHub
```bash
git push -u origin master
```

## Method 2: Create New Repository on GitHub

If you prefer to create a new repository:

### Step 1: Create repository on GitHub
1. Go to https://github.com/new
2. Name your repository (e.g., "my-portfolio")
3. Don't initialize with README
4. Click "Create repository"

### Step 2: Push to new repository
```bash
cd "C:\Users\smipp\Desktop\portfolio\remix-of-remix-of-hobby-photographer-template-main"
git init
git add .
git commit -m "Initial commit: Portfolio project"
git branch -M master
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin master
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY_NAME` with your actual GitHub username and repository name.

## Important Notes

### Branch Name
- Your repository uses **master** as the default branch (not main)
- Always push to **master** branch

### Files That Will Be Pushed
All files in your project directory will be pushed, including:
- Source code (src/)
- Configuration files (.env, vite.config.ts, etc.)
- Documentation files (README.md, DEPLOYMENT-GUIDE.md, etc.)
- Build files (dist/ folder after running npm run build)

### Files That Won't Be Pushed
Some files are ignored by .gitignore:
- node_modules/ (dependencies)
- .env.local (local environment variables)

## Verification

After pushing:

1. **Visit your repository**:
   https://github.com/saimaniippili/personal-portfolio

2. **Verify files were uploaded**:
   - You should see all your project files
   - Check that the latest commit message appears

3. **Check branch**:
   - Make sure you're on the **master** branch

## Troubleshooting

### If you get authentication errors:
1. Use GitHub personal access token instead of password
2. Or use SSH keys (more secure)

### If you get "remote origin already exists":
```bash
git remote set-url origin https://github.com/saimaniippili/personal-portfolio.git
```

### If you get "Updates were rejected":
```bash
git pull origin master --allow-unrelated-histories
git push -u origin master
```

## Next Steps After Pushing

1. **Set up CI/CD** (optional):
   - Netlify, Vercel, or GitHub Actions can automatically deploy when you push

2. **Share your repository**:
   - Others can clone your project with:
     ```bash
     git clone https://github.com/saimaniippili/personal-portfolio.git
     ```

3. **Continue development**:
   - Make changes locally
   - Commit: `git commit -am "Description of changes"`
   - Push: `git push origin master`

Your project is now ready to be shared and deployed!