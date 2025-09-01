# Deploy HERE AND NOW AI Gaming Hub to GitHub Pages

## Automated GitHub CLI Deployment

Follow these steps to deploy the kids-gaming-site to GitHub and publish via GitHub Pages using GitHub CLI (`gh`).

### Prerequisites
1. Install GitHub CLI: https://cli.github.com/
2. Authenticate with GitHub: `gh auth login`
3. Navigate to the project directory

### Step 1: Initialize Git Repository (if not done)
```bash
cd kids-gaming-site
git init
git add .
git commit -m "Initial commit: HERE AND NOW AI Gaming Hub with branding integration"
```

### Step 2: Create GitHub Repository
Use GitHub CLI to create the repository with the name matching the local folder:
```bash
gh repo create kidsgamingsite --public --license MIT --source=. --push
```

This command will:
- Create a public repository named "kidsgamingsite"
- Add MIT license
- Set current directory as source
- Push the initial commit

### Step 3: Configure GitHub Pages
Enable GitHub Pages for the repository:
```bash
gh repo edit kidsgamingsite --homepage "https://hereandnowai.github.io/kidsgamingsite"
```

### Step 4: Verify Repository Creation
Open the repository in your browser:
```bash
gh repo view kidsgamingsite --web
```

### Step 5: Configure GitHub Pages (Manual Step)
After repository creation, manually enable GitHub Pages:
1. Go to repository Settings → Pages
2. Select "Deploy from a branch"
3. Choose "gh-pages" branch (will be created by GitHub Actions)
4. Select "/ (root)" folder
5. Click Save

## Deployment Result

After successful deployment:

**Repository created and pushed:**
- Repository URL: `https://github.com/hereandnowai/kidsgamingsite`

**Site deployed at:**
- Live Site: `https://hereandnowai.github.io/kidsgamingsite`
- (Allow a few minutes for the site to go live after first deployment)

## GitHub Actions Workflow

The included `.github/workflows/gh-pages.yml` will automatically:
1. Trigger on pushes to main branch
2. Deploy the site to GitHub Pages
3. Use the `peaceiris/actions-gh-pages@v3` action
4. Publish to the `gh-pages` branch

## Project Features

The deployed site includes:
- ✅ HERE AND NOW AI branding integration
- ✅ Dynamic logo loading from GitHub repository
- ✅ Brand colors (#FFDF00, #004040)
- ✅ AI-themed games and content
- ✅ Responsive design for all devices
- ✅ Contact information and social media links
- ✅ Accessibility features and semantic HTML

## Troubleshooting

### If GitHub CLI is not available:
```bash
# Manual approach
git remote add origin https://github.com/hereandnowai/kidsgamingsite.git
git branch -M main
git push -u origin main
```

### If deployment fails:
1. Check GitHub Actions tab for build errors
2. Verify `.nojekyll` file exists
3. Ensure GitHub Pages is configured correctly
4. Check repository permissions

---

**Deployment Commands Summary:**
```bash
# One-line deployment
gh repo create kidsgamingsite --public --license MIT --source=. --push

# Configure homepage
gh repo edit kidsgamingsite --homepage "https://hereandnowai.github.io/kidsgamingsite"

# View repository
gh repo view kidsgamingsite --web
```
