import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';

import { Avatar } from '@/components/ui/Avatar';
import { useTheme } from '@/theme';
import {
  formatPatientDetailMeta,
  formatPatientGoal,
  formatPatientLastConsult,
} from '@/utils/patient-format';

import { createPatientHeaderStyles } from './PatientHeader.styles';
import type { PatientHeaderProps } from './PatientHeader.types';

export function PatientHeader({ patient, onBack, onToggleFavorite }: PatientHeaderProps) {
  const theme = useTheme();
  const styles = createPatientHeaderStyles(theme);
  const goal = formatPatientGoal(patient.notes);

  return (
    <View style={styles.root}>
      <View style={styles.nav}>
        <View style={styles.navSide}>
          {onBack ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              onPress={onBack}
              style={({ pressed }) => [styles.navButton, { opacity: pressed ? 0.7 : 1 }]}
            >
              <Ionicons name="chevron-back" size={22} color={theme.colors.text} />
            </Pressable>
          ) : null}
        </View>
        <Text style={styles.navTitle} numberOfLines={1}>
          Detalhe do Paciente
        </Text>
        <View style={styles.navSide}>
          {onToggleFavorite ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                patient.favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
              }
              onPress={onToggleFavorite}
              style={({ pressed }) => [styles.navButton, { opacity: pressed ? 0.7 : 1 }]}
            >
              <Ionicons
                name={patient.favorite ? 'star' : 'star-outline'}
                size={20}
                color={patient.favorite ? theme.colors.warning : theme.colors.textMuted}
              />
            </Pressable>
          ) : null}
        </View>
      </View>

      <View style={styles.card}>
        <Avatar name={patient.name} uri={patient.avatarUrl} size="lg" />
        <View style={styles.identity}>
          <Text style={styles.name} numberOfLines={1}>
            {patient.name}
          </Text>
          <Text style={styles.meta}>{formatPatientDetailMeta(patient)}</Text>
          <Text style={styles.meta}>{formatPatientLastConsult(patient)}</Text>
          {goal ? (
            <View style={styles.goalBadge}>
              <Text style={styles.goalText}>{goal}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}
