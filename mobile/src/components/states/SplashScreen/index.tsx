import { SplashScreen as NativeSplash } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';

import { useTheme } from '@/theme';

import { createSplashScreenStyles, splashMarkIconSize } from './SplashScreen.styles';
import type { SplashScreenProps } from './SplashScreen.types';

const DOT_INDICES = [0, 1, 2] as const;
const DOT_INTERVAL_MS = 380;

type SplashDotsProps = {
  styles: ReturnType<typeof createSplashScreenStyles>;
};

function SplashDots({ styles }: SplashDotsProps) {
  const [activeDot, setActiveDot] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveDot((current) => (current + 1) % DOT_INDICES.length);
    }, DOT_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.dots} accessibilityRole="progressbar">
      {DOT_INDICES.map((index) => (
        <View
          key={index}
          style={[styles.dot, index === activeDot ? styles.dotActive : styles.dotIdle]}
        />
      ))}
    </View>
  );
}

export function SplashScreen({ onLayout }: SplashScreenProps) {
  const theme = useTheme();
  const styles = createSplashScreenStyles(theme);
  const MarkIcon = theme.brand.MarkIcon;
  const hiddenNative = useRef(false);

  const handleLayout = useCallback(() => {
    if (!hiddenNative.current) {
      hiddenNative.current = true;
      NativeSplash.hide();
    }
    onLayout?.();
  }, [onLayout]);

  return (
    <View style={styles.root} onLayout={handleLayout}>
      <View style={styles.mark} accessibilityElementsHidden>
        <MarkIcon size={splashMarkIconSize} color={theme.colors.surface} />
      </View>
      <Text style={styles.brandName}>{theme.brand.displayName}</Text>
      <Text style={styles.tagline}>{theme.brand.tagline}</Text>
      <SplashDots styles={styles} />
    </View>
  );
}
