import { useLocalSearchParams, useRouter } from 'expo-router';

import { PatientDetailScreen } from '@/components/patients/PatientDetailScreen';
import { ErrorState, LoadingState } from '@/components/states';
import {
  getAiActionsErrorMessage,
  useFeatureFlagsQuery,
  useGenerateAiActionsMutation,
  usePatientQuery,
  useUpdatePatientFavoriteMutation,
} from '@/queries';
import { isAiActionsAvailable } from '@/services/feature-flags.service';

export default function PatientDetailRoute() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const patientId = typeof id === 'string' ? id : Array.isArray(id) ? (id[0] ?? '') : '';

  const patientQuery = usePatientQuery(patientId);
  const flagsQuery = useFeatureFlagsQuery();
  const aiMutation = useGenerateAiActionsMutation(patientId);
  const favoriteMutation = useUpdatePatientFavoriteMutation();

  if (!patientId) {
    return (
      <ErrorState
        title="Paciente inválido"
        message="Não foi possível identificar o paciente."
        onRetry={() => router.back()}
      />
    );
  }

  if (patientQuery.isPending) {
    return <LoadingState message="Carregando paciente…" />;
  }

  if (patientQuery.isError || !patientQuery.data) {
    return (
      <ErrorState
        title="Erro ao carregar"
        message="Não foi possível carregar o detalhe do paciente."
        onRetry={() => void patientQuery.refetch()}
      />
    );
  }

  const aiAvailable =
    flagsQuery.isSuccess && flagsQuery.data ? isAiActionsAvailable(flagsQuery.data) : false;
  const aiError = aiMutation.isError ? getAiActionsErrorMessage(aiMutation.error) : null;

  return (
    <PatientDetailScreen
      patient={patientQuery.data}
      onBack={() => router.back()}
      onToggleFavorite={() =>
        favoriteMutation.mutate({
          id: patientId,
          favorite: !patientQuery.data.favorite,
        })
      }
      aiAvailable={aiAvailable}
      aiFlagsReady={!flagsQuery.isPending}
      aiPending={aiMutation.isPending}
      aiError={aiError}
      aiActions={aiMutation.data?.actions ?? null}
      onGenerateAiActions={() => aiMutation.mutate()}
    />
  );
}
