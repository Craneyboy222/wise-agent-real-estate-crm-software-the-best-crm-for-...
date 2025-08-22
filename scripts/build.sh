#!/bin/bash

# Build script for the enterprise application

# Ensure clean build directory
rm -rf build

# Build frontend
cd frontend
npm install
npm run build
cd ..

# Build backend
cd backend
npm install
npm run build
cd ..

# Notify user
echo "Build complete."
