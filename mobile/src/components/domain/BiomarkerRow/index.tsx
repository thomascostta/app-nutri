import Ionicons from '@expo/vector-icons/Ionicons';
import { type ComponentProps, memo } from 'react';
import { Text, View } from 'react-native';

import { useTheme } from '@/theme';
import {
  biomarkerClinicalStatus,
  biomarkerTrend,
  formatBiomarkerRefLabel,
  formatBiomarkerValue,
} from '@/utils/patient-format';

import {
  createBiomarkerRowStyles,
  resolveClinicalColors,
  resolveTrendColor,
} from './BiomarkerRow.styles';
import type { BiomarkerRowProps } from './BiomarkerRow.types';

const STATUS_LABEL: Record<ReturnType<typeof biomarkerClinicalStatus>, string> = {
  ok: 'ok',
  attention: 'atenção',
  critical: 'crítico',
  unknown: 'sem ref.',
};

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const TREND_ICON: Record<ReturnType<typeof biomarkerTrend>, IoniconName> = {
  up: 'arrow-up',
  down: 'arrow-down',
  stable: 'remove',
};

export const BiomarkerRow = memo(function BiomarkerRow({ biomarker }: BiomarkerRowProps) {
  const theme = useTheme();
  const styles = createBiomarkerRowStyles(theme);
  const reference = formatBiomarkerRefLabel(biomarker);
  const status = biomarkerClinicalStatus(biomarker);
  const trend = biomarkerTrend(biomarker);
  const clinical = resolveClinicalColors(theme, status);

  return (
    <View style={styles.root} accessibilityLabel={biomarker.name}>
      <View style={styles.left}>
        <Text style={styles.name}>{biomarker.name}</Text>
        {reference ? <Text style={styles.reference}>{reference}</Text> : null}
      </View>
      <View style={styles.right}>
        <View style={styles.valueRow}>
          <Text style={styles.value}>{formatBiomarkerValue(biomarker)}</Text>
          <Ionicons name={TREND_ICON[trend]} size={14} color={resolveTrendColor(theme, trend)} />
        </View>
        <View style={[styles.badge, { backgroundColor: clinical.backgroundColor }]}>
          <Text style={[styles.badgeLabel, { color: clinical.color }]}>{STATUS_LABEL[status]}</Text>
        </View>
      </View>
    </View>
  );
});
