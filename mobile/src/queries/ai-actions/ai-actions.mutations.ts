import { useEffect, useRef } from 'react';

import { useMutation } from '@tanstack/react-query';
import { isAxiosError } from 'axios';

import * as patientsService from '@/services/patients.service';

import { aiActionKeys } from './ai-actions.keys';

export function getAiActionsErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    if (error.response?.status === 503) {
      return 'Ações de IA indisponíveis no momento. Tente novamente mais tarde.';
    }
    if (error.response?.status === 403) {
      return 'Você não tem permissão para gerar ações neste paciente.';
    }
    if (error.response?.status === 404) {
      return 'Paciente não encontrado.';
    }
    if (!error.response) {
      return 'Não foi possível conectar à API.';
    }
  }
  return 'Falha ao gerar ações de IA. Tente novamente.';
}

export function useGenerateAiActionsMutation(patientId: string) {
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  return useMutation({
    mutationKey: aiActionKeys.generate(patientId),
    mutationFn: () => {
      abortRef.current = new AbortController();
      return patientsService.generateAiActions(patientId, abortRef.current.signal);
    },
  });
}
