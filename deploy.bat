@echo off
REM Deployment Script for HERE AND NOW AI Gaming Hub
REM This script automates the GitHub repository creation and deployment process

echo Starting deployment of HERE AND NOW AI Gaming Hub...
echo.

REM Check if we're in the correct directory
if not exist "index.html" (
    echo Error: index.html not found. Please ensure you're in the kids-gaming-site directory.
    pause
    exit /b 1
)

echo Step 1: Initializing Git repository...
git init
if %errorlevel% neq 0 (
    echo Git init failed. Please check if Git is installed.
    pause
    exit /b 1
)

echo Step 2: Adding all files to Git...
git add .

echo Step 3: Creating initial commit...
git commit -m "Initial commit: HERE AND NOW AI Gaming Hub with branding integration"

echo Step 4: Creating GitHub repository with GitHub CLI...
echo Note: This requires GitHub CLI to be installed and authenticated.
gh repo create kidsgamingsite --public --license MIT --source=. --push

if %errorlevel% neq 0 (
    echo GitHub CLI command failed. Please ensure:
    echo 1. GitHub CLI is installed ^(https://cli.github.com/^)
    echo 2. You are authenticated ^(run: gh auth login^)
    echo 3. You have internet connection
    echo.
    echo Manual deployment instructions:
    echo 1. Create repository manually on GitHub
    echo 2. Add remote: git remote add origin https://github.com/indrakumar-patturajan-agilysys/kidsgamingsite.git
    echo 3. Push code: git push -u origin main
    pause
    exit /b 1
)

echo Step 5: Configuring GitHub Pages...
gh repo edit kidsgamingsite --homepage "https://hereandnowai.github.io/kidsgamingsite"

echo Step 6: Opening repository in browser...
gh repo view kidsgamingsite --web

echo.
echo ===============================================
echo Deployment Complete!
echo ===============================================
echo Repository: https://github.com/indrakumar-patturajan-agilysys/hereandnowai/kidsgamingsite
echo Live Site: https://hereandnowai.github.io/kidsgamingsite
echo ^(Allow a few minutes for the site to go live^)
echo.
echo Manual steps remaining:
echo 1. Go to repository Settings ^> Pages
echo 2. Select "Deploy from a branch"
echo 3. Choose "gh-pages" branch
echo 4. Click Save
echo ===============================================

pause
