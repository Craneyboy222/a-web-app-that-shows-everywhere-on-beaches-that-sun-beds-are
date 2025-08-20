#!/bin/bash

# Build script

# Build the frontend using React.js
cd frontend
npm run build

# Build the backend
cd ../backend
npm run build

# Prepare static files
cp -r ../frontend/build/* ../backend/public/
