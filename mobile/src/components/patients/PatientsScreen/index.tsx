import Ionicons from '@expo/vector-icons/Ionicons';
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PatientListItem } from '@/components/domain/PatientListItem';
import { EmptyState, ErrorState, LoadingState } from '@/components/states';
import { Input } from '@/components/ui/Input';
import { usePatientsQuery, useUpdatePatientFavoriteMutation } from '@/queries/patients';
import type { Patient } from '@/schemas/patient.schema';
import { useTheme } from '@/theme';

import { createPatientsScreenStyles } from './PatientsScreen.styles';
import type { PatientsFilter } from './PatientsScreen.types';

const FILTERS: { id: PatientsFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'favorites', label: 'Favoritos' },
  { id: 'recent', label: 'Recentes' },
];

function filterPatients(patients: Patient[], filter: PatientsFilter, search: string): Patient[] {
  const query = search.trim().toLowerCase();
  let list = patients;

  if (filter === 'favorites') {
    list = list.filter((p) => p.favorite);
  } else if (filter === 'recent') {
    const updatedAt = new Map(list.map((p) => [p.id, new Date(p.updatedAt).getTime()]));
    list = [...list].sort((a, b) => (updatedAt.get(b.id) ?? 0) - (updatedAt.get(a.id) ?? 0));
  }

  if (query) {
    list = list.filter((p) => p.name.toLowerCase().includes(query));
  }

  return list;
}

const keyExtractor = (item: Patient) => item.id;

export function PatientsScreen() {
  const theme = useTheme();
  const styles = createPatientsScreenStyles(theme);
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<PatientsFilter>('all');

  const { data, isPending, isError, refetch, isRefetching, isFetching } = usePatientsQuery();
  const { mutate: mutateFavorite } = useUpdatePatientFavoriteMutation();

  const patients = useMemo(() => data?.data ?? [], [data?.data]);
  const visible = useMemo(
    () => filterPatients(patients, filter, search),
    [patients, filter, search],
  );
  const activeCount = patients.length;
  const hasCachedData = patients.length > 0;

  const onAddPress = () => {
    Alert.alert('Em breve', 'A criação de pacientes estará disponível em breve.');
  };

  const onPatientPress = useCallback(
    (id: string) => router.push(`/(app)/(patients)/${id}`),
    [router],
  );

  const onToggleFavorite = useCallback(
    (patient: Patient) => mutateFavorite({ id: patient.id, favorite: !patient.favorite }),
    [mutateFavorite],
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Patient>) => (
      <PatientListItem
        patient={item}
        onPress={onPatientPress}
        onToggleFavorite={onToggleFavorite}
      />
    ),
    [onPatientPress, onToggleFavorite],
  );

  // Offline: se há cache persistido, mostra lista mesmo com isPending/isError.
  if (isPending && !hasCachedData) {
    return (
      <SafeAreaView style={styles.root} edges={['top']}>
        <View style={styles.stateWrap}>
          <LoadingState />
        </View>
      </SafeAreaView>
    );
  }

  if (isError && !hasCachedData) {
    return (
      <SafeAreaView style={styles.root} edges={['top']}>
        <View style={styles.stateWrap}>
          <ErrorState onRetry={() => void refetch()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.body}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.title}>Pacientes</Text>
            <Text style={styles.subtitle}>
              {activeCount} {activeCount === 1 ? 'paciente ativo' : 'pacientes ativos'}
              {isError && hasCachedData ? ' · offline' : ''}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Adicionar paciente"
            onPress={onAddPress}
            style={({ pressed }) => [styles.addButton, { opacity: pressed ? 0.8 : 1 }]}
          >
            <Ionicons name="add" size={26} color={theme.colors.surface} />
          </Pressable>
        </View>

        <Input
          placeholder="Buscar paciente..."
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          leftAccessory={<Ionicons name="search" size={18} color={theme.colors.textMuted} />}
          style={styles.search}
        />

        <View style={styles.filters}>
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setFilter(item.id)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {visible.length === 0 ? (
          <View style={styles.stateWrap}>
            <EmptyState
              title="Nenhum paciente"
              message={
                search.trim() || filter !== 'all'
                  ? 'Nenhum resultado para a busca ou filtro.'
                  : 'Sua carteira ainda está vazia.'
              }
            />
          </View>
        ) : (
          <View style={styles.listWrap}>
            <FlashList
              data={visible}
              keyExtractor={keyExtractor}
              contentContainerStyle={styles.listContent}
              refreshing={isRefetching || (isFetching && hasCachedData && !isPending)}
              onRefresh={() => void refetch()}
              renderItem={renderItem}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
