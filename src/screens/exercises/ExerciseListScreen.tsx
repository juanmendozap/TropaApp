import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Searchbar,
  Chip,
  Surface,
  useTheme,
  ActivityIndicator,
} from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Exercise } from '../../types';
import { useApp } from '../../context/AppContext';
import { useI18n } from '../../i18n';
import ExerciseCard from '../../components/ExerciseCard';

type ExerciseListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ExerciseList'
>;

interface Props {
  navigation: ExerciseListScreenNavigationProp;
}

type CategoryFilter = 'all' | 'resistance-band' | 'boxing';
type DifficultyFilter = 'all' | 'beginner' | 'intermediate' | 'advanced';

const ExerciseListScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const { exercises, isLoading } = useApp();
  const { t } = useI18n();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');

  // Filter exercises based on search and filters
  const filteredExercises = useMemo(() => {
    let result = exercises;

    // Apply category filter
    if (categoryFilter !== 'all') {
      result = result.filter(ex => ex.category === categoryFilter);
    }

    // Apply difficulty filter
    if (difficultyFilter !== 'all') {
      result = result.filter(ex => ex.difficulty === difficultyFilter);
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        ex =>
          ex.name.toLowerCase().includes(query) ||
          ex.description.toLowerCase().includes(query) ||
          ex.subcategory.toLowerCase().includes(query)
      );
    }

    return result;
  }, [exercises, categoryFilter, difficultyFilter, searchQuery]);

  const handleExercisePress = (exercise: Exercise) => {
    navigation.navigate('ExerciseDetail', { exerciseId: exercise.id });
  };

  const renderExerciseItem = ({ item }: { item: Exercise }) => (
    <ExerciseCard
      exercise={item}
      onPress={() => handleExercisePress(item)}
    />
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>{t.common.loading}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <Surface style={styles.searchContainer} elevation={1}>
        <Searchbar
          placeholder={t.exercises.searchPlaceholder}
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />
      </Surface>

      {/* Category Filters */}
      <View style={styles.filterSection}>
        <Text variant="labelLarge" style={styles.filterLabel}>{t.exercises.category}</Text>
        <View style={styles.chipContainer}>
          <Chip
            selected={categoryFilter === 'all'}
            onPress={() => setCategoryFilter('all')}
            style={styles.chip}
          >
            {t.exercises.all}
          </Chip>
          <Chip
            selected={categoryFilter === 'resistance-band'}
            onPress={() => setCategoryFilter('resistance-band')}
            style={styles.chip}
            icon="dumbbell"
          >
            {t.exercises.bands}
          </Chip>
          <Chip
            selected={categoryFilter === 'boxing'}
            onPress={() => setCategoryFilter('boxing')}
            style={styles.chip}
            icon="boxing-glove"
          >
            {t.exercises.boxing}
          </Chip>
        </View>
      </View>

      {/* Difficulty Filters */}
      <View style={styles.filterSection}>
        <Text variant="labelLarge" style={styles.filterLabel}>{t.exercises.difficulty}</Text>
        <View style={styles.chipContainer}>
          <Chip
            selected={difficultyFilter === 'all'}
            onPress={() => setDifficultyFilter('all')}
            style={styles.chip}
          >
            {t.exercises.all}
          </Chip>
          <Chip
            selected={difficultyFilter === 'beginner'}
            onPress={() => setDifficultyFilter('beginner')}
            style={[styles.chip, { backgroundColor: difficultyFilter === 'beginner' ? '#4CAF50' : undefined }]}
          >
            {t.exercises.beginner}
          </Chip>
          <Chip
            selected={difficultyFilter === 'intermediate'}
            onPress={() => setDifficultyFilter('intermediate')}
            style={[styles.chip, { backgroundColor: difficultyFilter === 'intermediate' ? '#FF9800' : undefined }]}
          >
            {t.exercises.intermediate}
          </Chip>
          <Chip
            selected={difficultyFilter === 'advanced'}
            onPress={() => setDifficultyFilter('advanced')}
            style={[styles.chip, { backgroundColor: difficultyFilter === 'advanced' ? '#F44336' : undefined }]}
          >
            {t.exercises.advanced}
          </Chip>
        </View>
      </View>

      {/* Results Count */}
      <Text variant="bodySmall" style={styles.resultsText}>
        {filteredExercises.length} {t.exercises.exercisesFound}
      </Text>

      {/* Exercise List */}
      <FlatList
        data={filteredExercises}
        renderItem={renderExerciseItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text variant="titleMedium" style={styles.emptyText}>
              {t.exercises.noExercises}
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              {t.exercises.adjustFilters}
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a0f',
  },
  loadingText: {
    marginTop: 16,
    color: '#8a8a8a',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#12121a',
  },
  searchBar: {
    backgroundColor: '#1a1a24',
  },
  filterSection: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#12121a',
  },
  filterLabel: {
    marginBottom: 8,
    color: '#8a8a8a',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginRight: 4,
  },
  resultsText: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    color: '#8a8a8a',
    backgroundColor: '#12121a',
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f2e',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    color: '#8a8a8a',
    marginBottom: 8,
  },
  emptySubtext: {
    color: '#666',
  },
});

export default ExerciseListScreen;
