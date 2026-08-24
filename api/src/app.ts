import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { errorHandler } from './middlewares/error.middleware';
import { authRoutes } from './routes/auth.routes';
import { featureFlagsRoutes } from './routes/feature-flags.routes';
import { healthRoutes } from './routes/health.routes';
import { patientsRoutes } from './routes/patients.routes';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  app.use('/api/health', healthRoutes);
  app.use('/api/auth', authRoutes);
  app.use('/api/patients', patientsRoutes);
  app.use('/api/feature-flags', featureFlagsRoutes);

  app.use(errorHandler);

  return app;
}
