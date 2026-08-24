import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack, type ErrorBoundaryProps } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { FatalErrorLayout, SplashScreen as BrandSplashScreen } from '@/components/states';
import { QueryProvider } from '@/queries/QueryProvider';
import { useAuthStore } from '@/stores';
import { ThemeProvider, useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  SplashScreen.hide();
  const message =
    __DEV__ && error.message ? error.message : 'Ocorreu um erro inesperado. Tente novamente.';

  return <FatalErrorLayout title="Algo deu errado" message={message} onRetry={retry} />;
}

function RootNavigator() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      />
    </>
  );
}

export default function RootLayout() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const [bootError, setBootError] = useState<string | null>(null);

  useEffect(() => {
    void hydrate().catch(() => {
      setBootError('Não foi possível restaurar a sessão.');
    });
  }, [hydrate]);

  if (bootError) {
    SplashScreen.hide();
    return <FatalErrorLayout title="Erro ao carregar a sessão" message={bootError} />;
  }

  const ready = (fontsLoaded || Boolean(fontError)) && isHydrated;

  return (
    <ThemeProvider>
      {ready ? (
        <QueryProvider>
          <RootNavigator />
        </QueryProvider>
      ) : (
        <BrandSplashScreen />
      )}
    </ThemeProvider>
  );
}
