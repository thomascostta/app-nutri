import * as SecureStore from 'expo-secure-store';

import { nutritionistSchema, type Nutritionist } from '@/schemas/auth.schema';

const TOKEN_KEY = 'nutri.auth.token';
const NUTRITIONIST_KEY = 'nutri.auth.nutritionist';

export async function getAuthToken(): Promise<string | null> {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function setAuthToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function clearAuthToken(): Promise<void> {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function getStoredNutritionist(): Promise<Nutritionist | null> {
  const raw = await SecureStore.getItemAsync(NUTRITIONIST_KEY);
  if (!raw) return null;
  try {
    return nutritionistSchema.parse(JSON.parse(raw));
  } catch {
    return null;
  }
}

export async function setStoredNutritionist(nutritionist: Nutritionist): Promise<void> {
  await SecureStore.setItemAsync(NUTRITIONIST_KEY, JSON.stringify(nutritionist));
}

export async function clearStoredNutritionist(): Promise<void> {
  await SecureStore.deleteItemAsync(NUTRITIONIST_KEY);
}

export async function clearAuthSession(): Promise<void> {
  await Promise.all([clearAuthToken(), clearStoredNutritionist()]);
}
