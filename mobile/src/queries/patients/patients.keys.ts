export const patientKeys = {
  all: ['patients'] as const,
  lists: () => [...patientKeys.all, 'list'] as const,
  list: (nutritionistId?: string) =>
    [...patientKeys.lists(), nutritionistId ?? 'anonymous'] as const,
  details: () => [...patientKeys.all, 'detail'] as const,
  detail: (id: string, nutritionistId?: string) =>
    [...patientKeys.details(), nutritionistId ?? 'anonymous', id] as const,
};
