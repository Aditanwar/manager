import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import { config } from './config.js';
import authRoutes from './routes/auth.routes.js';
import taskRoutes from './routes/task.routes.js';
import { errorHandler } from './middleware/error.js';

const app = express();

// Security & middleware
app.use(helmet());
app.use(cors({ origin: config.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());
if (config.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Rate limit (mainly for auth endpoints)
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });

app.get('/api/v1/health', (req, res) => {
  res.json({ ok: true, service: 'task-manager-api' });
});

app.use('/api/v1/auth', authLimiter, authRoutes);
app.use('/api/v1/tasks', taskRoutes);

// Error handling
app.use(errorHandler);

// Start server only after DB connects
async function start() {
  try {
    await mongoose.connect(config.MONGO_URI);
    app.listen(config.PORT, () => {
      console.log(`API listening on http://localhost:${config.PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();

export default app;


