import { useMutation, useQueryClient } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

import type { LoginRequest, LoginResponse } from '@/schemas/auth.schema';
import * as authService from '@/services/auth.service';
import { useAuthStore } from '@/stores';

import { patientKeys } from '../patients/patients.keys';

export function getLoginErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (error.response?.status === 401) {
      return 'E-mail ou senha incorretos. Tente novamente.';
    }
    if (error.response?.status === 400) {
      return 'Dados de login inválidos.';
    }
    if (!error.response) {
      return 'Não foi possível conectar à API.';
    }
  }
  return 'Falha ao entrar. Tente novamente.';
}

export function useLoginMutation() {
  const setSession = useAuthStore((s) => s.setSession);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: LoginRequest) => authService.login(input),
    onSuccess: async (data: LoginResponse) => {
      queryClient.removeQueries({ queryKey: patientKeys.all });
      await setSession(data.token, data.nutritionist);
    },
  });
}
