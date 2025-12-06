#!/bin/bash

# Pixora Studio Deployment Script
# This script helps deploy the project to various platforms

echo "🚀 Pixora Studio Deployment Script"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2)
echo "📦 Node.js version: $NODE_VERSION"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Check if project dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Run lint check
echo "🔍 Running lint check..."
npm run lint
if [ $? -ne 0 ]; then
    echo "❌ Lint check failed. Please fix errors before deploying."
    exit 1
fi

# Build the project
echo "🏗️ Building project..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix build errors."
    exit 1
fi

# Ask for deployment platform
echo ""
echo "🌐 Choose deployment platform:"
echo "1) Vercel (Recommended)"
echo "2) Netlify"
echo "3) Traditional Hosting (export files)"
echo "4) Exit"
echo ""
read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo "🚀 Deploying to Vercel..."
        if ! command -v vercel &> /dev/null; then
            echo "📦 Installing Vercel CLI..."
            npm install -g vercel
        fi
        vercel --prod
        ;;
    2)
        echo "🚀 Deploying to Netlify..."
        if ! command -v netlify &> /dev/null; then
            echo "📦 Installing Netlify CLI..."
            npm install -g netlify-cli
        fi
        netlify deploy --prod --dir=.next
        ;;
    3)
        echo "📁 Preparing files for traditional hosting..."
        echo "✅ Build files are ready in .next directory"
        echo "📋 Upload the contents of .next folder to your hosting provider"
        echo "🌐 Make sure to configure your server to serve the index.html file"
        ;;
    4)
        echo "👋 Exiting deployment script..."
        exit 0
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "✅ Deployment process completed!"
echo "📊 Don't forget to:"
echo "   • Configure environment variables"
echo "   • Set up domain and DNS"
echo "   • Enable SSL certificate"
echo "   • Set up monitoring"
echo ""
echo "🎉 Good luck with your Pixora Studio deployment!"