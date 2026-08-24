import type { AiAction } from '@/schemas/ai-actions.schema';
import type { PatientDetail } from '@/schemas/patient.schema';

export type PatientDetailScreenProps = {
  patient: PatientDetail;
  onBack: () => void;
  onToggleFavorite: () => void;
  aiAvailable: boolean;
  aiFlagsReady: boolean;
  aiPending: boolean;
  aiError: string | null;
  aiActions: AiAction[] | null;
  onGenerateAiActions: () => void;
};
