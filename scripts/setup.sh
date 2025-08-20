#!/bin/bash

# Setup script

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get update
sudo apt-get install -y postgresql postgresql-contrib

# Install global Node.js packages
sudo npm install -g pm2

# Navigate to the project directory
cd /path/to/your/project

# Install project dependencies
npm install

# Copy environment variables
cp .env.example .env

# Generate JWT secret
SECRET=$(openssl rand -base64 32)
echo "JWT_SECRET=$SECRET" >> .env

# Start PostgreSQL service
sudo service postgresql start

# Create database and user
sudo -u postgres psql -c "CREATE USER beachappuser WITH PASSWORD 'securepassword';"
sudo -u postgres psql -c "CREATE DATABASE beachappdb OWNER beachappuser;"

# Migrate the database
./scripts/migrate.sh

# Seed the database
./scripts/seed.sh
