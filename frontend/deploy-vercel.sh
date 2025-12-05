#!/bin/bash

echo "🚀 Deploying Linazchain Wallet to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "Installing Vercel CLI..."
    npm install -g vercel
fi

# Login to Vercel (if not already logged in)
vercel whoami || vercel login

# Build the project
echo "Building project..."
npm run build

# Deploy to Vercel
echo "Deploying..."
vercel --prod

echo "✅ Deployment complete!"
echo "📱 Your app is live at: https://linazchain-wallet.vercel.app"
