#!/bin/bash

# Deployment script

# Pull the latest code from the repository
git pull origin main

# Install the latest dependencies
npm install

# Build the project
./scripts/build.sh

# Restart the application using pm2
pm2 restart beachapp

# Clear cache and temporary files
npm cache clean --force

# Run database migrations
./scripts/migrate.sh
