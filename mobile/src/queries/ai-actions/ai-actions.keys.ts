export const aiActionKeys = {
  all: ['ai-actions'] as const,
  byPatient: (patientId: string) => [...aiActionKeys.all, patientId] as const,
  generate: (patientId: string) => [...aiActionKeys.all, 'generate', patientId] as const,
};
