#!/bin/bash
set -e

echo "🚀 Initializing Linazchain L3 Protocol - Phase 1"

# Install dependencies
npm init -y
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npm install @openzeppelin/contracts @openzeppelin/contracts-upgradeable

# Initialize Hardhat
npx hardhat init --yes

# Create directory structure
mkdir -p contracts/{core,governance,security,proxy}
mkdir -p scripts/{deploy,verify}
mkdir -p test

echo "✅ Setup complete"
