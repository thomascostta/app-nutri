import { Redirect, Stack } from 'expo-router';

import { useAuthStore } from '@/stores';

export default function AuthLayout() {
  const token = useAuthStore((s) => s.token);
  const isUnlocked = useAuthStore((s) => s.isUnlocked);

  if (token && isUnlocked) {
    return <Redirect href="/(app)/(patients)" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
