import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list';
import { useCallback, useEffect } from 'react';
import { Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AiActionCard } from '@/components/domain/AiActionCard';
import { BiomarkerRow } from '@/components/domain/BiomarkerRow';
import { PatientHeader } from '@/components/domain/PatientHeader';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { useTheme } from '@/theme';

import { createPatientDetailScreenStyles } from './PatientDetailScreen.styles';
import type { PatientDetailScreenProps } from './PatientDetailScreen.types';

type Biomarker = PatientDetailScreenProps['patient']['biomarkers'][number];

const DOT_PULSE_MS = 280;
const DOT_STAGGER_MS = 160;
const ACTIONS_PANEL_MAX_RATIO = 0.32;

function AnalyzingDot({ index }: { index: number }) {
  const theme = useTheme();
  const styles = createPatientDetailScreenStyles(theme);
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withDelay(index * DOT_STAGGER_MS, withTiming(1, { duration: DOT_PULSE_MS })),
        withTiming(0.3, { duration: DOT_PULSE_MS }),
        withDelay((2 - index) * DOT_STAGGER_MS, withTiming(0.3, { duration: 0 })),
      ),
      -1,
    );
    return () => cancelAnimation(opacity);
  }, [index, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return <Animated.View style={[styles.dot, animatedStyle]} />;
}

function AnalyzingDots() {
  const theme = useTheme();
  const styles = createPatientDetailScreenStyles(theme);

  return (
    <View
      style={styles.dots}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {[0, 1, 2].map((index) => (
        <AnalyzingDot key={index} index={index} />
      ))}
    </View>
  );
}

const keyExtractor = (item: Biomarker) => item.id;

export function PatientDetailScreen({
  patient,
  onBack,
  onToggleFavorite,
  aiAvailable,
  aiFlagsReady,
  aiPending,
  aiError,
  aiActions,
  onGenerateAiActions,
}: PatientDetailScreenProps) {
  const theme = useTheme();
  const styles = createPatientDetailScreenStyles(theme);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Biomarker>) => <BiomarkerRow biomarker={item} />,
    [],
  );

  const hasOpenActions = Boolean(aiActions && aiActions.length > 0);

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.listWrap}>
        <View style={styles.listHeader}>
          <PatientHeader patient={patient} onBack={onBack} onToggleFavorite={onToggleFavorite} />
          <Text style={styles.sectionTitle}>Biomarcadores</Text>
        </View>
        <View style={styles.biomarkersList}>
          <FlashList
            data={patient.biomarkers}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={<Text style={styles.empty}>Nenhum biomarcador cadastrado.</Text>}
          />
        </View>
        {hasOpenActions ? (
          <LinearGradient
            colors={[`${theme.colors.text}00`, `${theme.colors.text}1A`]}
            style={styles.footerScrim}
            pointerEvents="none"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
        ) : null}
      </View>
      {aiFlagsReady ? (
        <View style={[styles.footerSection, hasOpenActions && styles.footerSectionOpen]}>
          <Text style={styles.sectionTitle}>Ações de IA</Text>
          <AiActionsBody
            aiAvailable={aiAvailable}
            aiPending={aiPending}
            aiError={aiError}
            aiActions={aiActions}
            onGenerateAiActions={onGenerateAiActions}
          />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

function AiActionsBody({
  aiAvailable,
  aiPending,
  aiError,
  aiActions,
  onGenerateAiActions,
}: Pick<
  PatientDetailScreenProps,
  'aiAvailable' | 'aiPending' | 'aiError' | 'aiActions' | 'onGenerateAiActions'
>) {
  const theme = useTheme();
  const styles = createPatientDetailScreenStyles(theme);
  const { height: windowHeight } = useWindowDimensions();
  const actionsMaxHeight = Math.round(windowHeight * ACTIONS_PANEL_MAX_RATIO);

  if (!aiAvailable) {
    return (
      <View
        style={styles.unavailableCard}
        accessibilityRole="text"
        accessibilityLabel="IA não disponível. Recurso não habilitado neste plano."
      >
        <Text style={styles.unavailableTitle}>IA não disponível</Text>
        <Text style={styles.unavailableSubtitle}>Recurso não habilitado neste plano</Text>
      </View>
    );
  }

  if (aiPending) {
    return (
      <View
        style={styles.stateCard}
        accessibilityRole="progressbar"
        accessibilityLabel="Analisando biomarcadores"
      >
        <AnalyzingDots />
        <Text style={styles.analyzingText}>Analisando biomarcadores...</Text>
      </View>
    );
  }

  return (
    <>
      {aiError ? <InlineAlert message={aiError} /> : null}
      {aiActions && aiActions.length > 0 ? (
        <ScrollView
          style={[styles.actionsScroll, { maxHeight: actionsMaxHeight }]}
          contentContainerStyle={styles.actionsList}
          nestedScrollEnabled
          showsVerticalScrollIndicator
        >
          {aiActions.map((action, index) => (
            <AiActionCard key={`${index}-${action.title}`} action={action} />
          ))}
        </ScrollView>
      ) : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Gerar ações com IA"
          onPress={onGenerateAiActions}
          style={({ pressed }) => [styles.generateButton, { opacity: pressed ? 0.9 : 1 }]}
        >
          <Ionicons name="sparkles" size={18} color={theme.colors.surface} />
          <Text style={styles.generateLabel}>Gerar ações com IA</Text>
        </Pressable>
      )}
    </>
  );
}
