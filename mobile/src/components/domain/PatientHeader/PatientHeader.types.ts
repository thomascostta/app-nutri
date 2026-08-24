import type { PatientDetail } from '@/schemas/patient.schema';

export type PatientHeaderProps = {
  patient: PatientDetail;
  onBack?: () => void;
  onToggleFavorite?: () => void;
};
