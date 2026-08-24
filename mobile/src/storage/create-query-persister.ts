import type { PersistedClient, Persister } from '@tanstack/react-query-persist-client';

import type { KeyValueStorage } from './kv-storage';

const QUERY_CACHE_KEY = 'tanstack-query-cache';

export function createQueryPersister(storage: KeyValueStorage): Persister {
  return {
    persistClient: async (client: PersistedClient) => {
      storage.setItem(QUERY_CACHE_KEY, JSON.stringify(client));
    },
    restoreClient: async () => {
      const raw = storage.getItem(QUERY_CACHE_KEY);
      if (!raw) return undefined;
      return JSON.parse(raw) as PersistedClient;
    },
    removeClient: async () => {
      storage.removeItem(QUERY_CACHE_KEY);
    },
  };
}
