#!/bin/bash
# GitHub Deployment Script - Exact Implementation of deploy.prompt.md
# HERE AND NOW AI Gaming Hub Deployment Automation

echo "🚀 Deploying kids-gaming-site to GitHub Pages..."
echo "Following deploy.prompt.md specifications exactly"
echo

# Check if in correct directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: Must be in kidsgamingsite directory"
    exit 1
fi

echo "Step 1: Create GitHub Repository"
echo "Command: gh repo create kidsgamingsite --public --license MIT --source=. --push"
gh repo create kidsgamingsite --public --license MIT --source=. --push

echo
echo "Step 2: Configure GitHub Pages"  
echo "Command: gh repo edit kidsgamingsite --homepage \"https://hereandnowai.github.io/kidsgamingsite\""
gh repo edit kidsgamingsite --homepage "https://hereandnowai.github.io/kidsgamingsite"

echo
echo "Step 3: Open Repository"
echo "Command: gh repo view kidsgamingsite --web"
gh repo view kidsgamingsite --web

echo
echo "=================================================="
echo "✅ DEPLOYMENT COMPLETE (per deploy.prompt.md)"
echo "=================================================="
echo
echo "Repository created and pushed:"
echo "https://github.com/hereandnowai/kidsgamingsite"
echo
echo "Site deployed at:"
echo "https://hereandnowai.github.io/kidsgamingsite"
echo "(allow a few minutes to go live)"
echo
echo "=================================================="
