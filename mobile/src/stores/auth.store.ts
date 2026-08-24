import { create } from 'zustand';

import type { Nutritionist } from '@/schemas/auth.schema';
import { secureToken } from '@/storage';

type AuthState = {
  token: string | null;
  nutritionist: Nutritionist | null;
  isHydrated: boolean;
  /** Sessão liberada após login fresco ou biometria. */
  isUnlocked: boolean;
  setSession: (token: string, nutritionist: Nutritionist) => Promise<void>;
  clearSession: () => Promise<void>;
  unlock: () => void;
  hydrate: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  nutritionist: null,
  isHydrated: false,
  isUnlocked: false,

  setSession: async (token, nutritionist) => {
    await Promise.all([
      secureToken.setAuthToken(token),
      secureToken.setStoredNutritionist(nutritionist),
    ]);
    set({ token, nutritionist, isUnlocked: true });
  },

  clearSession: async () => {
    try {
      await secureToken.clearAuthSession();
    } catch {
      // Falha ao deletar do SecureStore não deve impedir o logout em memória
      // (interceptor 401 chama com `void`; rethrow viraria unhandled rejection).
    }
    set({ token: null, nutritionist: null, isUnlocked: false });
  },

  unlock: () => {
    set({ isUnlocked: true });
  },

  hydrate: async () => {
    if (get().isHydrated) return;
    try {
      const [token, nutritionist] = await Promise.all([
        secureToken.getAuthToken(),
        secureToken.getStoredNutritionist(),
      ]);
      set({
        token,
        nutritionist,
        isHydrated: true,
        isUnlocked: !token,
      });
    } catch {
      set({ token: null, nutritionist: null, isHydrated: true, isUnlocked: true });
    }
  },
}));
