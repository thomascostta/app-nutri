import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Text, View } from 'react-native';

import { useTheme } from '@/theme';

import { createInlineAlertStyles, inlineAlertIconSize } from './InlineAlert.styles';
import type { InlineAlertProps } from './InlineAlert.types';

export function InlineAlert({ message }: InlineAlertProps) {
  const theme = useTheme();
  const styles = createInlineAlertStyles(theme);

  return (
    <View style={styles.root} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <MaterialCommunityIcons
        name="alert-circle"
        size={inlineAlertIconSize}
        color={theme.colors.error}
      />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}
