#!/bin/bash

# AWS EC2 Setup Script for Volunteer-NGO Connect
# Run this script on your EC2 instance after connecting via SSH

echo "=========================================="
echo "Volunteer-NGO Connect - EC2 Setup Script"
echo "=========================================="
echo ""

# Update system
echo "Step 1: Updating system..."
sudo apt update && sudo apt upgrade -y

# Install Node.js
echo ""
echo "Step 2: Installing Node.js 20.x..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify Node.js installation
echo ""
echo "Node.js version:"
node --version
echo "npm version:"
npm --version

# Install PM2
echo ""
echo "Step 3: Installing PM2..."
sudo npm install -g pm2

# Install Nginx
echo ""
echo "Step 4: Installing Nginx..."
sudo apt install -y nginx

# Install Git
echo ""
echo "Step 5: Installing Git..."
sudo apt install -y git

# Setup firewall
echo ""
echo "Step 6: Configuring firewall..."
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow 3000
echo "y" | sudo ufw enable

echo ""
echo "=========================================="
echo "Basic setup complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Clone your repository: git clone YOUR_REPO_URL"
echo "2. Navigate to project: cd YOUR_PROJECT_NAME"
echo "3. Install dependencies: npm install"
echo "4. Create .env.local file with your environment variables"
echo "5. Build the application: npm run build"
echo "6. Start with PM2: pm2 start server.js --name volunteer-ngo-app"
echo "7. Configure Nginx (see AWS_EC2_DEPLOYMENT_GUIDE.md)"
echo ""
