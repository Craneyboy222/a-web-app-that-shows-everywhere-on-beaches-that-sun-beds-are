#!/bin/bash

# Database migration script

# Ensure PostgreSQL service is running
sudo service postgresql start

# Run database migrations using Sequelize CLI
npx sequelize-cli db:migrate
