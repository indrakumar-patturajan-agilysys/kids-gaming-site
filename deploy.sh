#!/bin/bash

# Deployment Script for HERE AND NOW AI Gaming Hub
# This script automates the GitHub repository creation and deployment process

set -e  # Exit on any error

echo "Starting deployment of HERE AND NOW AI Gaming Hub..."
echo

# Check if we're in the correct directory
if [ ! -f "index.html" ]; then
    echo "Error: index.html not found. Please ensure you're in the kids-gaming-site directory."
    exit 1
fi

echo "Step 1: Initializing Git repository..."
git init

echo "Step 2: Adding all files to Git..."
git add .

echo "Step 3: Creating initial commit..."
git commit -m "Initial commit: HERE AND NOW AI Gaming Hub with branding integration"

echo "Step 4: Creating GitHub repository with GitHub CLI..."
echo "Note: This requires GitHub CLI to be installed and authenticated."

if ! command -v gh &> /dev/null; then
    echo "GitHub CLI not found. Please install it from https://cli.github.com/"
    exit 1
fi

# Check if authenticated
if ! gh auth status &> /dev/null; then
    echo "Please authenticate with GitHub CLI first:"
    echo "Run: gh auth login"
    exit 1
fi

gh repo create kidsgamingsite --public --license MIT --source=. --push

echo "Step 5: Configuring GitHub Pages..."
gh repo edit kidsgamingsite --homepage "https://hereandnowai.github.io/kidsgamingsite"

echo "Step 6: Opening repository in browser..."
gh repo view kidsgamingsite --web

echo
echo "==============================================="
echo "Deployment Complete!"
echo "==============================================="
echo "Repository: https://github.com/hereandnowai/kidsgamingsite"
echo "Live Site: https://hereandnowai.github.io/kidsgamingsite"
echo "(Allow a few minutes for the site to go live)"
echo
echo "Manual steps remaining:"
echo "1. Go to repository Settings > Pages"
echo "2. Select 'Deploy from a branch'"
echo "3. Choose 'gh-pages' branch"
echo "4. Click Save"
echo "==============================================="
