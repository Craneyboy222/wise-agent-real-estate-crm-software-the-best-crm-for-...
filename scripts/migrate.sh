#!/bin/bash

# Database migration script

# Apply database migrations
npx sequelize-cli db:migrate

# Notify user
if [ $? -eq 0 ]; then
  echo "Database migrations applied successfully."
else
  echo "Migration failed. Please check the logs above."
fi
