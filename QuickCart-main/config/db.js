import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/quickcard";

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env"
  );
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    // Options: reduce server selection timeout so failures surface quickly
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
    };

    // Redact credentials for logging
    const redactUri = (uri) => {
      try {
        return uri.replace(/:\/\/[\s\S]*?:.*?@/, '://*****:*****@');
      } catch (e) {
        return 'mongodb://<redacted>';
      }
    };

    const redacted = redactUri(MONGODB_URI || '');

    cached.promise = mongoose.connect(MONGODB_URI, opts)
      .then((mongoose) => {
        console.log('✅ MongoDB connected successfully to', redacted);
        return mongoose;
      })
      .catch((error) => {
        console.error('❌ MongoDB connection error:', error.message);
        console.error('Attempted to connect to:', redacted);
        throw error;
      });
  }
  
  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null; // Reset on error so it can retry
    throw error;
  }
}
 
export default connectDB;