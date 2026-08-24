import Ionicons from '@expo/vector-icons/Ionicons';
import { Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme';

import { createErrorStateStyles, errorIconInnerSize } from './ErrorState.styles';
import type { ErrorStateProps } from './ErrorState.types';

export function ErrorState({
  title = 'Erro ao carregar',
  message = 'Verifique sua conexão e tente novamente',
  onRetry,
}: ErrorStateProps) {
  const theme = useTheme();
  const styles = createErrorStateStyles(theme);

  return (
    <View style={styles.root} accessibilityRole="alert">
      <View style={styles.iconOuter} accessibilityElementsHidden>
        <Ionicons
          name="alert-circle-outline"
          size={errorIconInnerSize}
          color={theme.colors.error}
        />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? <Button label="Tentar novamente" variant="secondary" onPress={onRetry} /> : null}
    </View>
  );
}
