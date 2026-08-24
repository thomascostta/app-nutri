import { z } from 'zod';

export const aiActionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  priority: z.enum(['high', 'medium', 'low']),
});

export const aiActionsResponseSchema = z.object({
  actions: z.array(aiActionSchema).min(1),
});

export type AiActionsResponse = z.infer<typeof aiActionsResponseSchema>;
