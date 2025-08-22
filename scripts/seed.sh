#!/bin/bash

# Database seeding script

# Seed database
npx sequelize-cli db:seed:all

# Notify user
if [ $? -eq 0 ]; then
  echo "Database seeded successfully."
else
  echo "Seeding failed. Please check the logs above."
fi
