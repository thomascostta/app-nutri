import type { ConfigContext, ExpoConfig } from 'expo/config';

const brandMeta = {
  nutricare: {
    name: 'NutriCare',
    slug: 'nutricare',
    scheme: 'nutricare',
    splashBackground: '#E8F5EE',
  },
  vitalife: {
    name: 'VitaLife',
    slug: 'vitalife',
    scheme: 'vitalife',
    splashBackground: '#FDEEE8',
  },
} as const;

const fallbackMeta = {
  name: 'Nutri',
  slug: 'nutri',
  scheme: 'nutri',
  splashBackground: '#F5F5F5',
} as const;

type BrandKey = keyof typeof brandMeta;

function parseBrand(raw: string | undefined): BrandKey | undefined {
  const id = raw?.toLowerCase();
  if (id === 'nutricare' || id === 'vitalife') return id;
  return undefined;
}

const rawBrand = process.env.EXPO_PUBLIC_BRAND;
const brand = parseBrand(rawBrand);
const meta = brand ? brandMeta[brand] : fallbackMeta;
const nativeId = brand ?? 'app';

/** Preenchido após `eas init` / `eas update:configure` (ou via env). */
const easProjectId = process.env.EAS_PROJECT_ID?.trim() || undefined;

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: meta.name,
  slug: meta.slug,
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: meta.scheme,
  userInterfaceStyle: 'light',
  backgroundColor: meta.splashBackground,
  runtimeVersion: {
    policy: 'appVersion',
  },
  updates: easProjectId
    ? {
        url: `https://u.expo.dev/${easProjectId}`,
        checkAutomatically: 'ON_LOAD',
        fallbackToCacheTimeout: 0,
      }
    : {
        enabled: false,
      },
  ios: {
    supportsTablet: true,
    bundleIdentifier: `com.nutri.${nativeId}`,
  },
  android: {
    adaptiveIcon: {
      backgroundColor: meta.splashBackground,
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    package: `com.nutri.${nativeId}`,
    predictiveBackGestureEnabled: false,
  },
  web: {
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    'expo-secure-store',
    'expo-font',
    'expo-image',
    'expo-status-bar',
    'expo-updates',
    [
      'expo-splash-screen',
      {
        backgroundColor: meta.splashBackground,
        image: './assets/images/splash-icon.png',
        imageWidth: 76,
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    brand: brand ?? rawBrand,
    apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:9000',
    eas: easProjectId ? { projectId: easProjectId } : undefined,
  },
});
