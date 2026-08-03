import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import profileRoutes from './routes/profile.routes.js';
import financialHealthRoutes from './routes/financialHealth.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';
import contextRoutes from './routes/context.routes.js';
import chatRoutes from './routes/chat.routes.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';

const app = express();
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

// Allow any localhost port in development for Vite's dynamic port assignment
const corsOrigin = process.env.NODE_ENV === 'production'
  ? clientUrl
  : (origin, callback) => {
      if (!origin || /^http:\/\/localhost:\d+$/.test(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    };

app.use(helmet());
app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));
app.use(cookieParser());

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'DhanSarthi API is running.',
    data: { environment: process.env.NODE_ENV || 'development' },
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/v1', profileRoutes);
app.use('/api/v1', dashboardRoutes);
app.use('/api/v1', financialHealthRoutes);
app.use('/api/v1', analyticsRoutes);
app.use('/api/v1', contextRoutes);
app.use('/api/v1', chatRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
