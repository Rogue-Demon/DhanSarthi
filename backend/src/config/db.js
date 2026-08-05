import mongoose from 'mongoose';

let memoryServer = null;

/**
 * Resolves the connection string to use.
 *
 * A configured MONGO_URI is always preferred. When it is absent in development,
 * an in-memory MongoDB instance is used as a local fallback.
 */
const resolveConnectionString = async () => {
  const { MONGO_URI, NODE_ENV } = process.env;
  if (MONGO_URI) {
    return { connectionString: MONGO_URI, isMemoryServer: false };
  }

  if (NODE_ENV === 'production') {
    throw new Error('MONGO_URI is not configured. Set it in your environment for production.');
  }

  // Development fallback: spin up a self-contained in-memory MongoDB.
  const { MongoMemoryServer } = await import('mongodb-memory-server');
  memoryServer = await MongoMemoryServer.create();
  const connectionString = memoryServer.getUri();
  console.info('Development mode: using mongodb-memory-server (in-memory MongoDB).');
  return { connectionString, isMemoryServer: true };
};

export const connectDatabase = async () => {
  mongoose.connection.on('error', (error) => {
    console.error(`MongoDB connection error: ${error.message}`);
  });

  try {
    const { connectionString, isMemoryServer } = await resolveConnectionString();
    await mongoose.connect(connectionString, {
      serverSelectionTimeoutMS: 30000,
    });
    const host = isMemoryServer
      ? 'mongodb-memory-server (dev)'
      : mongoose.connection.host;
    console.info(`MongoDB connected: ${host}`);
    return true;
  } catch (error) {
    console.warn(`MongoDB connection failed: ${error.message}. Starting without a database connection.`);
    return false;
  }
};

export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
};
