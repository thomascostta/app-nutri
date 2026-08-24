import { memo } from 'react';
import { Text, View } from 'react-native';

import type { AiAction } from '@/schemas/ai-actions.schema';
import { useTheme } from '@/theme';

import { createAiActionCardStyles, resolvePriorityColors } from './AiActionCard.styles';
import type { AiActionCardProps } from './AiActionCard.types';

const PRIORITY_LABEL: Record<AiAction['priority'], string> = {
  high: 'Alta',
  medium: 'Média',
  low: 'Baixa',
};

export const AiActionCard = memo(function AiActionCard({ action }: AiActionCardProps) {
  const theme = useTheme();
  const styles = createAiActionCardStyles(theme);
  const priority = resolvePriorityColors(theme, action.priority);

  return (
    <View style={styles.root} accessibilityLabel={action.title}>
      <View style={styles.header}>
        <Text style={styles.title}>{action.title}</Text>
        <View style={[styles.badge, { backgroundColor: priority.backgroundColor }]}>
          <Text style={[styles.badgeLabel, { color: priority.color }]}>
            {PRIORITY_LABEL[action.priority]}
          </Text>
        </View>
      </View>
      <Text style={styles.description}>{action.description}</Text>
    </View>
  );
});
