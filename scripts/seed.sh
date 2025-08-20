#!/bin/bash

# Database seeding script

# Ensure PostgreSQL service is running
sudo service postgresql start

# Run database seeders using Sequelize CLI
npx sequelize-cli db:seed:all
