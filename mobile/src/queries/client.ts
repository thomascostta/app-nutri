import { QueryClient } from '@tanstack/react-query';

/** Factory do QueryClient compartilhado pelo app (instanciado uma vez no QueryProvider). */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Evita refetch imediato: dados considerados fresh por 1 min.
        staleTime: 60_000,
        // Mantém cache inativo por 24h (alinha com persistência offline).
        gcTime: 1000 * 60 * 60 * 24,
        // Uma retentativa em falha de rede/transiente; não mascara erros reais.
        retry: 1,
        // Refetch em foreground fica ativo (default) via focusManager+AppState
        // no QueryProvider; staleTime de 1 min evita refetch em massa.
      },
      mutations: {
        // Nunca retry automático em POST/PUT/DELETE (risco de efeitos duplicados).
        retry: 0,
      },
    },
  });
}
