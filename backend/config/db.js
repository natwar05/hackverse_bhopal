const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

let memoryServer = null;
let connectionPromise = null;

/**
 * Connects the Express server to MongoDB using Mongoose.
 * Uses MONGO_URI from .env first. In development, if no local MongoDB
 * daemon is running on localhost, falls back to an embedded MongoDB server
 * so beginners can run the full MERN stack immediately.
 */
async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  connectionPromise = connectWithFallback().catch((error) => {
    connectionPromise = null;
    throw error;
  });

  return connectionPromise;
}

async function connectWithFallback() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error('MONGO_URI is missing in your .env file.');
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (err) {
    const isLocalUri = uri.includes('127.0.0.1') || uri.includes('localhost');
    const isDev = process.env.NODE_ENV !== 'production';

    if (!isDev || !isLocalUri) {
      throw err;
    }

    console.warn('Local MongoDB not detected on port 27017. Starting embedded dev MongoDB...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const dbPath = path.join(__dirname, '..', '.mongodb-data');
    fs.mkdirSync(dbPath, { recursive: true });

    memoryServer = await MongoMemoryServer.create({
      instance: {
        dbPath,
        storageEngine: 'wiredTiger',
      },
    });

    const memUri = memoryServer.getUri('learning-buddy');
    const conn = await mongoose.connect(memUri);
    console.log(`Embedded dev MongoDB connected: ${memUri}`);
    return conn;
  }
}

module.exports = connectDB;
