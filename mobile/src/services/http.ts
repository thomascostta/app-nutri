import Constants from 'expo-constants';
import { create, isAxiosError } from 'axios';

import { useAuthStore } from '@/stores/auth.store';

import { apiRoutes } from './api-routes';

const API_PORT = 9000;

/** Em dev sem env, deriva o host do Metro (funciona em device físico e emulador). */
function resolveDevApiUrl(): string | undefined {
  if (!__DEV__) return undefined;
  const host = Constants.expoConfig?.hostUri?.split(':')[0];
  return host ? `http://${host}:${API_PORT}` : undefined;
}

function resolveApiUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL;
  const fromExtra = Constants.expoConfig?.extra?.apiUrl as string | undefined;
  return fromEnv ?? fromExtra ?? resolveDevApiUrl() ?? `http://localhost:${API_PORT}`;
}

export const http = create({
  baseURL: resolveApiUrl(),
  timeout: 20_000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

http.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (isAxiosError(error) && error.response?.status === 401) {
      const url = error.config?.url ?? '';
      if (!url.includes(apiRoutes.login)) {
        void useAuthStore.getState().clearSession();
      }
    }
    return Promise.reject(error);
  },
);
