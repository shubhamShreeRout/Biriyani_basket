#!/bin/bash

# Build Docker image
docker build -t ceo-polling-app:latest .

# Run container
docker run -p 3000:3000 ceo-polling-app:latest

# Or use docker-compose
# docker-compose up
