import type { NextFunction, Request, Response } from 'express';
import { featureFlagService } from '../services/feature-flag.service';

export class FeatureFlagsController {
  get(_req: Request, res: Response, next: NextFunction): void {
    try {
      res.status(200).json(featureFlagService.getFlags());
    } catch (err) {
      next(err);
    }
  }
}

export const featureFlagsController = new FeatureFlagsController();
