import Ionicons from '@expo/vector-icons/Ionicons';
import { memo } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Avatar } from '@/components/ui/Avatar';
import { useTheme } from '@/theme';
import { formatPatientMeta } from '@/utils/patient-format';

import { createPatientListItemStyles } from './PatientListItem.styles';
import type { PatientListItemProps } from './PatientListItem.types';

export const PatientListItem = memo(function PatientListItem({
  patient,
  onPress,
  onToggleFavorite,
}: PatientListItemProps) {
  const theme = useTheme();
  const styles = createPatientListItemStyles(theme);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={patient.name}
      onPress={() => onPress(patient.id)}
      style={({ pressed }) => [styles.root, { opacity: pressed ? 0.7 : 1 }]}
    >
      <Avatar name={patient.name} uri={patient.avatarUrl} size="md" />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {patient.name}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {formatPatientMeta(patient)}
        </Text>
      </View>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            patient.favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
          }
          hitSlop={8}
          onPress={() => onToggleFavorite(patient)}
          style={({ pressed }) => [styles.favoriteHit, { opacity: pressed ? 0.6 : 1 }]}
        >
          <Ionicons
            name={patient.favorite ? 'star' : 'star-outline'}
            size={22}
            color={patient.favorite ? theme.colors.warning : theme.colors.textMuted}
          />
        </Pressable>
        <Ionicons name="chevron-forward" size={18} color={theme.colors.textMuted} />
      </View>
    </Pressable>
  );
});
