import { ActivityIndicator, Text, View } from 'react-native';

import { useTheme } from '@/theme';

import { createLoadingStateStyles } from './LoadingState.styles';
import type { LoadingStateProps } from './LoadingState.types';

export function LoadingState({ message = 'Carregando…' }: LoadingStateProps) {
  const theme = useTheme();
  const styles = createLoadingStateStyles(theme);

  return (
    <View style={styles.root}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}
