#!/bin/bash

# Deployment script for the enterprise application

# Build the application
./scripts/build.sh

# Push to AWS
aws s3 sync ./build s3://your-bucket-name --delete

# Notify user
echo "Deployment complete. Application is live."
