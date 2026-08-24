import { Router } from 'express';
import { patientsController } from '../controllers/patients.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

export const patientsRoutes = Router();

patientsRoutes.use(authMiddleware);
patientsRoutes.get('/', (req, res, next) => patientsController.list(req, res, next));
patientsRoutes.get('/:id', (req, res, next) => patientsController.getById(req, res, next));
patientsRoutes.patch('/:id', (req, res, next) => patientsController.patch(req, res, next));
patientsRoutes.post('/:id/ai-actions', (req, res, next) =>
  patientsController.aiActions(req, res, next),
);
