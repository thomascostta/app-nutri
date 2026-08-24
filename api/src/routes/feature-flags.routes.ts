import { Router } from 'express';
import { featureFlagsController } from '../controllers/feature-flags.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export const featureFlagsRoutes = Router();

featureFlagsRoutes.get('/', authMiddleware, (req, res, next) =>
  featureFlagsController.get(req, res, next),
);
