import { useQuery } from '@tanstack/react-query';

import * as patientsService from '@/services/patients.service';
import { useAuthStore } from '@/stores';

import { patientKeys } from './patients.keys';

export function usePatientsQuery() {
  const nutritionistId = useAuthStore((s) => s.nutritionist?.id);

  return useQuery({
    queryKey: patientKeys.list(nutritionistId),
    queryFn: ({ signal }) => patientsService.listPatients(signal),
    enabled: Boolean(nutritionistId),
    networkMode: 'offlineFirst',
  });
}

export function usePatientQuery(id: string) {
  const nutritionistId = useAuthStore((s) => s.nutritionist?.id);

  return useQuery({
    queryKey: patientKeys.detail(id, nutritionistId),
    queryFn: ({ signal }) => patientsService.getPatient(id, signal),
    enabled: Boolean(nutritionistId && id),
  });
}
