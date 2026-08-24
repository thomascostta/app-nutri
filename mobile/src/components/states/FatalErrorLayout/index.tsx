import { Pressable, Text, View } from 'react-native';

import { createFatalErrorLayoutStyles } from './FatalErrorLayout.styles';
import type { FatalErrorLayoutProps } from './FatalErrorLayout.types';

const styles = createFatalErrorLayoutStyles();

export function FatalErrorLayout({
  title = 'Algo deu errado',
  message = 'Não foi possível continuar.',
  onRetry,
  retryLabel = 'Tentar novamente',
}: FatalErrorLayoutProps) {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={retryLabel}
          onPress={onRetry}
          style={({ pressed }) => [styles.retry, { opacity: pressed ? 0.9 : 1 }]}
        >
          <Text style={styles.retryLabel}>{retryLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
