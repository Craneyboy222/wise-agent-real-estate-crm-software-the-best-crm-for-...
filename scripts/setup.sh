#!/bin/bash

# Setup script for the enterprise application

# Update package lists
sudo apt-get update

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# Set up PostgreSQL
sudo -u postgres psql -c "CREATE USER app_user WITH PASSWORD 'securepassword';"
sudo -u postgres createdb -O app_user enterprise_app_db

# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Install project dependencies
npm install

# Setup environment variables
cp .env.example .env

# Generate JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))" > jwt.secret

# Notify user
echo "Setup complete. Please configure your .env file with the necessary environment variables."
