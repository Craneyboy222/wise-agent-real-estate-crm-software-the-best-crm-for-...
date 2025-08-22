#!/bin/bash

# Test script for the enterprise application

# Run unit tests
npm run test

# Run integration tests
npm run test:integration

# Notify user
if [ $? -eq 0 ]; then
  echo "All tests passed successfully."
else
  echo "Some tests failed. Please check the logs above."
fi
