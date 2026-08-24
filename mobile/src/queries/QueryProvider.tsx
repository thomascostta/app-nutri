import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

import { queryPersister } from '@/storage';
import { useAuthStore } from '@/stores';

import { createQueryClient } from './client';
import { patientKeys } from './patients/patients.keys';

// RN não detecta reconexão sozinho: informa o TanStack Query via NetInfo
// (retoma queries/mutations pausadas quando a rede volta).
onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((state) => {
    setOnline(Boolean(state.isConnected));
  }),
);

type QueryProviderProps = {
  children: ReactNode;
};

const MAX_AGE_MS = 1000 * 60 * 60 * 24;

function shouldPersistPatientsQuery(query: {
  queryKey: readonly unknown[];
  state: { status: string };
}) {
  const listPrefix = patientKeys.lists();
  return (
    query.state.status === 'success' &&
    listPrefix.every((part, index) => query.queryKey[index] === part)
  );
}

export function QueryProvider({ children }: QueryProviderProps) {
  const [client] = useState(() => createQueryClient());
  const token = useAuthStore((s) => s.token);
  const hadTokenRef = useRef(false);

  // Foreground = "focus" em RN: habilita refetch de queries stale ao voltar ao app.
  useEffect(() => {
    if (Platform.OS === 'web') return;
    const subscription = AppState.addEventListener('change', (status) => {
      focusManager.setFocused(status === 'active');
    });
    return () => subscription.remove();
  }, []);

  // Sessão derrubada (logout/401): limpa cache em memória e persistido,
  // para dados de pacientes não sobreviverem ao logout no storage.
  useEffect(() => {
    if (token) {
      hadTokenRef.current = true;
      return;
    }
    if (hadTokenRef.current) {
      hadTokenRef.current = false;
      client.clear();
    }
  }, [token, client]);

  return (
    <PersistQueryClientProvider
      client={client}
      persistOptions={{
        persister: queryPersister,
        maxAge: MAX_AGE_MS,
        dehydrateOptions: {
          shouldDehydrateQuery: shouldPersistPatientsQuery,
        },
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
