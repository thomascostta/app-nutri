import { z } from 'zod';

/** Espelha `api/src/schemas/ai-actions.schema.ts`. */
export const aiActionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  priority: z.enum(['high', 'medium', 'low']),
});

export const aiActionsResponseSchema = z.object({
  actions: z.array(aiActionSchema).min(1),
});

export type AiAction = z.infer<typeof aiActionSchema>;
export type AiActionsResponse = z.infer<typeof aiActionsResponseSchema>;
