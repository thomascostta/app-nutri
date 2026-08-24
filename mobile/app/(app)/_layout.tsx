import { Redirect, Stack } from 'expo-router';

import { useAuthStore } from '@/stores';

export default function AppLayout() {
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const token = useAuthStore((s) => s.token);
  const isUnlocked = useAuthStore((s) => s.isUnlocked);

  // Aguarda hidratação: evita mandar deep link para o login antes da sessão carregar.
  if (!isHydrated) {
    return null;
  }

  if (!token) {
    return <Redirect href="/(auth)/login" />;
  }

  // Sessão existe mas está bloqueada: volta ao gate biométrico do index.
  if (!isUnlocked) {
    return <Redirect href="/" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
