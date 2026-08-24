import {
  loginRequestSchema,
  loginResponseSchema,
  type LoginRequest,
  type LoginResponse,
} from '@/schemas/auth.schema';

import { apiRoutes } from './api-routes';
import { http } from './http';

export async function login(input: LoginRequest): Promise<LoginResponse> {
  const body = loginRequestSchema.parse(input);
  const { data } = await http.post<unknown>(apiRoutes.login, body);
  return loginResponseSchema.parse(data);
}
