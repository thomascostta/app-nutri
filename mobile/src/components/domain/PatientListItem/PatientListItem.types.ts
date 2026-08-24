import type { Patient } from '@/schemas/patient.schema';

export type PatientListItemProps = {
  patient: Patient;
  onPress: (id: string) => void;
  onToggleFavorite: (patient: Patient) => void;
};
