import mongoose from 'mongoose';

export const connectDatabase = async () => {
  const { MONGO_URI } = process.env;

  if (!MONGO_URI) {
    console.warn('MONGO_URI is not configured. Starting without a database connection.');
    return false;
  }

  mongoose.connection.on('error', (error) => {
    console.error(`MongoDB connection error: ${error.message}`);
  });

  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS:30000,
    });
    console.info(`MongoDB connected: ${mongoose.connection.host}`);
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
};
