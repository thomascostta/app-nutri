import { z } from 'zod';

export const patientIdParamsSchema = z.object({
  id: z.string().uuid(),
});

export const patchPatientBodySchema = z.object({
  favorite: z.boolean(),
});

export type PatchPatientBody = z.infer<typeof patchPatientBodySchema>;
