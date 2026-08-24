import Feather from '@expo/vector-icons/Feather';
import { Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme';

import { createEmptyStateStyles, emptyIconInnerSize } from './EmptyState.styles';
import type { EmptyStateProps } from './EmptyState.types';

export function EmptyState({
  title = 'Nada por aqui',
  message = 'Não há itens para exibir.',
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const theme = useTheme();
  const styles = createEmptyStateStyles(theme);

  return (
    <View style={styles.root}>
      <View style={styles.iconOuter} accessibilityElementsHidden>
        <Feather name="user" size={emptyIconInnerSize} color={theme.colors.textMuted} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}
