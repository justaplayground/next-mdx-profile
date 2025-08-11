#!/bin/bash

# Start MongoDB as a replica set for local development
# This is required for Prisma transactions with MongoDB

echo "Starting MongoDB as a replica set..."

# Create data directory if it doesn't exist
mkdir -p ./data/db

# Start MongoDB with replica set configuration
mongod --replSet "rs0" --dbpath ./data/db --port 27017 &

# Wait for MongoDB to start
sleep 5

# Initialize the replica set
mongosh --eval "rs.initiate({
  _id: 'rs0',
  members: [
    { _id: 0, host: 'localhost:27017' }
  ]
})"

echo "MongoDB replica set started successfully!"
echo "You can now connect to: mongodb://localhost:27017/next-mdx-profile?replicaSet=rs0"
