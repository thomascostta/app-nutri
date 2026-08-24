import type { NextFunction, Request, Response } from 'express';
import { patientIdParamsSchema, patchPatientBodySchema } from '../schemas/patient.schema';
import { aiActionsService } from '../services/ai-actions.service';
import { patientsService } from '../services/patients.service';
import { UnauthorizedError } from '../utils/errors';

function requireAuth(req: Request): string {
  if (!req.auth?.sub) throw new UnauthorizedError();
  return req.auth.sub;
}

export class PatientsController {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const nutritionistId = requireAuth(req);
      const result = await patientsService.list(nutritionistId);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const nutritionistId = requireAuth(req);
      const { id } = patientIdParamsSchema.parse(req.params);
      const result = await patientsService.getById(nutritionistId, id);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }

  async patch(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const nutritionistId = requireAuth(req);
      const { id } = patientIdParamsSchema.parse(req.params);
      const body = patchPatientBodySchema.parse(req.body);
      const result = await patientsService.updateFavorite(nutritionistId, id, body.favorite);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }

  async aiActions(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const nutritionistId = requireAuth(req);
      const { id } = patientIdParamsSchema.parse(req.params);
      const patient = await patientsService.getOwnedEntity(nutritionistId, id);
      const result = await aiActionsService.generate(patient);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }
}

export const patientsController = new PatientsController();
