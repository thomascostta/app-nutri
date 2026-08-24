import { z } from 'zod';

export const loginRequestSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(1, 'Informe a senha'),
});

export const nutritionistSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(1),
});

export const loginResponseSchema = z.object({
  token: z.string().min(1),
  nutritionist: nutritionistSchema,
});

export type LoginRequest = z.infer<typeof loginRequestSchema>;
export type Nutritionist = z.infer<typeof nutritionistSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;
