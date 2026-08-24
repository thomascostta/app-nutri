import { useRouter } from 'expo-router';

import { FatalErrorLayout } from '@/components/states';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <FatalErrorLayout
      title="Página não encontrada"
      message="Esta rota não existe no app."
      retryLabel="Ir para o início"
      onRetry={() => router.replace('/')}
    />
  );
}
