import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { PatientDetail, PatientListResponse } from '@/schemas/patient.schema';
import * as patientsService from '@/services/patients.service';
import { useAuthStore } from '@/stores';

import { patientKeys } from './patients.keys';

type FavoriteVars = {
  id: string;
  favorite: boolean;
};

export function useUpdatePatientFavoriteMutation() {
  const queryClient = useQueryClient();
  const nutritionistId = useAuthStore((s) => s.nutritionist?.id);

  return useMutation({
    mutationFn: ({ id, favorite }: FavoriteVars) => patientsService.patchPatient(id, { favorite }),
    onMutate: async ({ id, favorite }) => {
      await queryClient.cancelQueries({ queryKey: patientKeys.lists() });
      await queryClient.cancelQueries({ queryKey: patientKeys.detail(id, nutritionistId) });

      const previousList = queryClient.getQueryData<PatientListResponse>(
        patientKeys.list(nutritionistId),
      );
      const previousDetail = queryClient.getQueryData<PatientDetail>(
        patientKeys.detail(id, nutritionistId),
      );

      if (previousList) {
        queryClient.setQueryData<PatientListResponse>(patientKeys.list(nutritionistId), {
          data: previousList.data.map((p) => (p.id === id ? { ...p, favorite } : p)),
        });
      }

      if (previousDetail) {
        queryClient.setQueryData<PatientDetail>(patientKeys.detail(id, nutritionistId), {
          ...previousDetail,
          favorite,
        });
      }

      return { previousList, previousDetail };
    },
    onError: (_err, { id }, context) => {
      if (context?.previousList) {
        queryClient.setQueryData(patientKeys.list(nutritionistId), context.previousList);
      }
      if (context?.previousDetail) {
        queryClient.setQueryData(patientKeys.detail(id, nutritionistId), context.previousDetail);
      }
    },
    onSettled: (_data, _error, { id }) => {
      void queryClient.invalidateQueries({ queryKey: patientKeys.lists() });
      void queryClient.invalidateQueries({ queryKey: patientKeys.detail(id, nutritionistId) });
    },
  });
}
