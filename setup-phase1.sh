#!/bin/bash
set -e

echo "🔥 Nuclear Setup - Linazchain Phase 1"

# Clean everything
rm -rf node_modules package-lock.json hardhat.config.js

# Create correct package.json
cat > package.json << 'EOF'
{
  "name": "linazchain-protocol",
  "version": "1.0.0",
  "description": "Linazchain L3 Protocol",
  "scripts": {
    "compile": "hardhat compile",
    "test": "hardhat test"
  },
  "devDependencies": {
    "hardhat": "^2.19.0",
    "@nomicfoundation/hardhat-toolbox": "^4.0.0",
    "@openzeppelin/contracts": "^5.0.0",
    "@openzeppelin/contracts-upgradeable": "^5.0.0"
  }
}
EOF

# Install
npm install --legacy-peer-deps

# Create correct Hardhat config
cat > hardhat.config.js << 'EOF'
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      },
      evmVersion: "shanghai"
    }
  },
  networks: {
    hardhat: {
      chainId: 1337
    }
  }
};
EOF

echo "✅ Setup Complete"
