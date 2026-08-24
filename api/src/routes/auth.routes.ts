import { Router } from 'express';
import { authController } from '../controllers/auth.controller';

export const authRoutes = Router();

authRoutes.post('/login', (req, res, next) => authController.login(req, res, next));
