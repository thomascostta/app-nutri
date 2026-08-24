import * as LocalAuthentication from 'expo-local-authentication';
import { useCallback, useEffect, useRef, useState } from 'react';

import { useAuthStore } from '@/stores';

/**
 * No cold start com sessão persistida: pede biometria antes de liberar o app.
 * Sem hardware/enrolamento → libera direto. Cancelamento/falha → mantém
 * bloqueado e permite nova tentativa (logout só por ação explícita do usuário).
 */
export function useBiometricUnlock() {
  const token = useAuthStore((s) => s.token);
  const isUnlocked = useAuthStore((s) => s.isUnlocked);
  const unlock = useAuthStore((s) => s.unlock);
  const clearSession = useAuthStore((s) => s.clearSession);
  const [hasFailed, setHasFailed] = useState(false);
  const promptingRef = useRef(false);
  const attemptedRef = useRef(false);

  const promptUnlock = useCallback(async () => {
    if (promptingRef.current) return;
    promptingRef.current = true;
    setHasFailed(false);

    try {
      const [hasHardware, isEnrolled] = await Promise.all([
        LocalAuthentication.hasHardwareAsync(),
        LocalAuthentication.isEnrolledAsync(),
      ]);

      if (!hasHardware || !isEnrolled) {
        unlock();
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Desbloqueie para acessar seus pacientes',
        cancelLabel: 'Cancelar',
        disableDeviceFallback: false,
      });

      if (result.success) {
        unlock();
      } else {
        setHasFailed(true);
      }
    } catch {
      setHasFailed(true);
    } finally {
      promptingRef.current = false;
    }
  }, [unlock]);

  useEffect(() => {
    if (!token || isUnlocked || attemptedRef.current) return;
    attemptedRef.current = true;
    void promptUnlock();
  }, [token, isUnlocked, promptUnlock]);

  return {
    hasFailed,
    retry: promptUnlock,
    signOut: clearSession,
  };
}
