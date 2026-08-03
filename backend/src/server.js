import 'dotenv/config';
import app from './app.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { initializeGemini } from './services/gemini.service.js';

const requestedPort = Number(process.env.PORT) || 5000;
let server;

const startServer = async (port = requestedPort) => {
  await connectDatabase();
  
  // Initialize Gemini AI
  try {
    initializeGemini();
    console.info('Gemini AI initialized successfully');
  } catch (error) {
    console.warn(`Warning: Gemini AI initialization failed: ${error.message}`);
    console.warn('Chat features will be disabled until GEMINI_API_KEY is configured.');
  }
  
  server = app.listen(port, () => {
    console.info(`DhanSarthi API listening on port ${port}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE' && port === requestedPort) {
      const fallbackPort = port + 1;
      console.warn(`Port ${port} is busy. Trying ${fallbackPort} instead.`);
      server.close(() => {
        startServer(fallbackPort).catch((startError) => {
          console.error(`Unable to start DhanSarthi API: ${startError.message}`);
          process.exit(1);
        });
      });
      return;
    }

    console.error(error);
    process.exit(1);
  });
};

const shutdown = async (signal) => {
  console.info(`${signal} received. Shutting down gracefully.`);
  if (server) {
    await new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
  }
  await disconnectDatabase();
  process.exit(0);
};

process.on('SIGINT', () => { shutdown('SIGINT').catch((error) => { console.error(error); process.exit(1); }); });
process.on('SIGTERM', () => { shutdown('SIGTERM').catch((error) => { console.error(error); process.exit(1); }); });

startServer().catch((error) => {
  console.error(`Unable to start DhanSarthi API: ${error.message}`);
  process.exit(1);
});
