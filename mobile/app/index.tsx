import { Redirect } from 'expo-router';
import { View } from 'react-native';

import { ErrorState } from '@/components/states';
import { Button } from '@/components/ui/Button';
import { useBiometricUnlock } from '@/hooks';
import { useAuthStore } from '@/stores';
import { useTheme } from '@/theme';

/** Roteia auth ↔ app; dispara biometria quando há sessão persistida. */
export default function Index() {
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const token = useAuthStore((s) => s.token);
  const isUnlocked = useAuthStore((s) => s.isUnlocked);
  const theme = useTheme();

  const { hasFailed, retry, signOut } = useBiometricUnlock();

  if (!isHydrated) {
    return null;
  }

  if (token && isUnlocked) {
    return <Redirect href="/(app)/(patients)" />;
  }

  if (token && !isUnlocked) {
    if (!hasFailed) {
      return null;
    }
    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <ErrorState
          title="Desbloqueio necessário"
          message="Autentique-se para acessar seus pacientes"
          onRetry={retry}
        />
        <View style={{ padding: theme.spacing.xl }}>
          <Button label="Sair da conta" variant="ghost" onPress={() => void signOut()} />
        </View>
      </View>
    );
  }

  return <Redirect href="/(auth)/login" />;
}
