#!/bin/bash
echo "🚀 Deploying to Polygon Amoy Testnet..."

npx hardhat run scripts/deploy/01_deploy_token.js --network polygonAmoy
npx hardhat run scripts/deploy/02_deploy_governance.js --network polygonAmoy
npx hardhat run scripts/deploy/04_deploy_vaa.js --network polygonAmoy
npx hardhat run scripts/deploy/05_deploy_vnt.js --network polygonAmoy
npx hardhat run scripts/deploy/06_deploy_ace.js --network polygonAmoy

echo "✅ Testnet deployment complete"
