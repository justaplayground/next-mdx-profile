# MongoDB Setup Guide

This guide explains how to fix the Prisma transaction error that occurs when using MongoDB.

## The Problem

The error `Prisma needs to perform transactions, which requires your MongoDB server to be run as a replica set` occurs because:

1. Prisma uses `connectOrCreate` operations in the code
2. These operations require transaction support
3. MongoDB transactions only work with replica sets (not standalone instances)

## Solutions

### Solution 1: Use MongoDB Replica Set (Recommended)

#### Option A: Local Development with Replica Set

1. **Stop any running MongoDB instance**

   ```bash
   # If using Homebrew
   brew services stop mongodb-community

   # If running manually, stop the process
   ```

2. **Run the provided script**

   ```bash
   cd api
   ./scripts/start-mongodb-replica.sh
   ```

3. **Update your environment variables**

   ```bash
   # Copy the example file
   cp env.example .env

   # The DATABASE_URL should now include replicaSet=rs0
   DATABASE_URL="mongodb://localhost:27017/next-mdx-profile?replicaSet=rs0"
   ```

4. **Verify the setup**
   ```bash
   # Connect to MongoDB and check replica set status
   mongosh --eval "rs.status()"
   ```

#### Option B: MongoDB Atlas (Cloud)

1. **Create a MongoDB Atlas cluster**

   - Go to [MongoDB Atlas](https://cloud.mongodb.com)
   - Create a free cluster (M0 tier supports replica sets)

2. **Get your connection string**

   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string

3. **Update your environment variables**
   ```bash
   DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/next-mdx-profile?retryWrites=true&w=majority"
   ```

### Solution 2: Code Modification (Alternative)

If you prefer not to use replica sets, the code has been modified to avoid transactions:

- **Before**: Used `connectOrCreate` which requires transactions
- **After**: Uses separate `findUnique` + `create` operations

This approach works with standalone MongoDB but has a small race condition risk in high-concurrency scenarios.

## Testing the Fix

1. **Start your API server**

   ```bash
   cd api
   npm run dev
   ```

2. **Test the reactions endpoint**

   ```bash
   curl -X POST http://localhost:3001/reactions/test-slug \
     -H "Content-Type: application/json" \
     -d '{
       "contentType": "POST",
       "contentTitle": "Test Post",
       "type": "CLAPPING",
       "count": 1,
       "section": "test"
     }'
   ```

3. **Check for errors**
   - The transaction error should no longer occur
   - Reactions should be created successfully

## Troubleshooting

### Replica Set Issues

- **"Replica set configuration is invalid"**: Ensure MongoDB is started with `--replSet` flag
- **"Cannot connect to replica set"**: Check if the replica set is properly initialized
- **"No primary available"**: Wait for the replica set to elect a primary (usually takes a few seconds)

### Connection Issues

- **"Connection refused"**: Ensure MongoDB is running on port 27017
- **"Authentication failed"**: Check username/password in connection string
- **"Database not found"**: The database will be created automatically on first use

### Code Issues

- **"Cannot find module '@prisma/client'"**: Run `npm install` and `npx prisma generate`
- **"Schema validation failed"**: Ensure your Prisma schema matches the database

## Production Considerations

- **Always use replica sets in production** for data consistency
- **Use MongoDB Atlas** or a properly configured MongoDB cluster
- **Implement proper error handling** for database operations
- **Monitor replica set health** and performance

## Additional Resources

- [Prisma MongoDB Documentation](https://www.prisma.io/docs/concepts/database-connectors/mongodb)
- [MongoDB Replica Set Tutorial](https://docs.mongodb.com/manual/tutorial/deploy-replica-set/)
- [MongoDB Atlas Setup](https://docs.atlas.mongodb.com/getting-started/)
