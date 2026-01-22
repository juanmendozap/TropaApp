import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {
  Text,
  Surface,
  Chip,
  Divider,
  useTheme,
  List,
} from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { useApp } from '../../context/AppContext';
import { useI18n } from '../../i18n';
import { getDifficultyColor, formatMuscleName } from '../../utils/helpers';
import MuscleMap from '../../components/MuscleMap';

type Props = NativeStackScreenProps<RootStackParamList, 'ExerciseDetail'>;

const ExerciseDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const theme = useTheme();
  const { exerciseId } = route.params;
  const { getExerciseById } = useApp();
  const { t } = useI18n();

  const exercise = getExerciseById(exerciseId);

  if (!exercise) {
    return (
      <View style={styles.errorContainer}>
        <Text variant="titleMedium">{t.exercises.noExercises}</Text>
      </View>
    );
  }

  const difficultyColor = getDifficultyColor(exercise.difficulty);

  const getDifficultyLabel = (difficulty: string): string => {
    switch (difficulty) {
      case 'beginner': return t.exercises.beginner;
      case 'intermediate': return t.exercises.intermediate;
      case 'advanced': return t.exercises.advanced;
      default: return difficulty;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <Surface style={styles.headerSection} elevation={1}>
        <View style={styles.headerTop}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              {exercise.category === 'resistance-band' ? t.exercises.resistanceBand : t.exercises.boxing}
            </Text>
          </View>
          <Chip
            style={[styles.difficultyChip, { backgroundColor: difficultyColor }]}
            textStyle={{ color: '#fff' }}
          >
            {getDifficultyLabel(exercise.difficulty)}
          </Chip>
        </View>

        <Text variant="headlineMedium" style={styles.title}>
          {exercise.name}
        </Text>

        <Text variant="bodyLarge" style={styles.description}>
          {exercise.description}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Text variant="labelSmall" style={styles.metaLabel}>{t.exercises.category}</Text>
            <Text variant="bodyMedium">{exercise.subcategory}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text variant="labelSmall" style={styles.metaLabel}>{t.exercises.equipment}</Text>
            <Text variant="bodyMedium">{exercise.equipment}</Text>
          </View>
        </View>
      </Surface>

      {/* Muscle Map Section */}
      <Surface style={styles.section} elevation={1}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          {t.exercises.musclesWorked}
        </Text>

        <MuscleMap
          primaryMuscles={exercise.primaryMuscles}
          secondaryMuscles={exercise.secondaryMuscles}
        />

        <View style={styles.muscleList}>
          <View style={styles.muscleColumn}>
            <Text variant="labelMedium" style={styles.muscleHeader}>
              {t.exercises.primary}
            </Text>
            {exercise.primaryMuscles.map((muscle, index) => (
              <Chip
                key={`primary-${index}`}
                style={[styles.muscleChip, styles.primaryMuscleChip]}
                textStyle={styles.primaryMuscleText}
              >
                {formatMuscleName(muscle)}
              </Chip>
            ))}
          </View>

          {exercise.secondaryMuscles.length > 0 && (
            <View style={styles.muscleColumn}>
              <Text variant="labelMedium" style={styles.muscleHeader}>
                {t.exercises.secondary}
              </Text>
              {exercise.secondaryMuscles.map((muscle, index) => (
                <Chip
                  key={`secondary-${index}`}
                  style={[styles.muscleChip, styles.secondaryMuscleChip]}
                >
                  {formatMuscleName(muscle)}
                </Chip>
              ))}
            </View>
          )}
        </View>

        {/* Muscle Education */}
        <Surface style={styles.educationBox} elevation={0}>
          <Text variant="labelMedium" style={styles.educationLabel}>
            {t.exercises.whyMusclesMatter}
          </Text>
          <Text variant="bodyMedium" style={styles.educationText}>
            {exercise.muscleEducation}
          </Text>
        </Surface>
      </Surface>

      {/* Instructions Section */}
      <Surface style={styles.section} elevation={1}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          {t.exercises.howToPerform}
        </Text>

        {exercise.instructions.map((instruction, index) => (
          <View key={index} style={styles.instructionItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>{index + 1}</Text>
            </View>
            <Text variant="bodyMedium" style={styles.instructionText}>
              {instruction}
            </Text>
          </View>
        ))}
      </Surface>

      {/* Tips Section */}
      <Surface style={[styles.section, styles.lastSection]} elevation={1}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          {t.exercises.proTips}
        </Text>
        <View style={styles.tipsList}>
          <List.Item
            title={t.exercises.tip1Title}
            description={t.exercises.tip1Desc}
            left={props => <List.Icon {...props} icon="check-circle" color="#4CAF50" />}
            titleStyle={styles.tipTitle}
            descriptionStyle={styles.tipDescription}
          />
          <List.Item
            title={t.exercises.tip2Title}
            description={t.exercises.tip2Desc}
            left={props => <List.Icon {...props} icon="check-circle" color="#4CAF50" />}
            titleStyle={styles.tipTitle}
            descriptionStyle={styles.tipDescription}
          />
          <List.Item
            title={t.exercises.tip3Title}
            description={t.exercises.tip3Desc}
            left={props => <List.Icon {...props} icon="check-circle" color="#4CAF50" />}
            titleStyle={styles.tipTitle}
            descriptionStyle={styles.tipDescription}
          />
        </View>
      </Surface>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerSection: {
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: '#1976d2',
    fontSize: 12,
    fontWeight: '600',
  },
  difficultyChip: {
    height: 28,
  },
  title: {
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 12,
  },
  description: {
    color: '#666',
    lineHeight: 24,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 24,
  },
  metaItem: {
    flex: 1,
  },
  metaLabel: {
    color: '#999',
    marginBottom: 4,
  },
  section: {
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  lastSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 16,
  },
  muscleList: {
    flexDirection: 'row',
    gap: 24,
    marginTop: 16,
  },
  muscleColumn: {
    flex: 1,
  },
  muscleHeader: {
    color: '#666',
    marginBottom: 8,
  },
  muscleChip: {
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  primaryMuscleChip: {
    backgroundColor: '#e8f5e9',
  },
  primaryMuscleText: {
    color: '#2e7d32',
  },
  secondaryMuscleChip: {
    backgroundColor: '#fff3e0',
  },
  educationBox: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#1976d2',
  },
  educationLabel: {
    color: '#1976d2',
    marginBottom: 8,
  },
  educationText: {
    color: '#555',
    lineHeight: 22,
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#1976d2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  instructionText: {
    flex: 1,
    color: '#444',
    lineHeight: 22,
    paddingTop: 4,
  },
  tipsList: {
    marginLeft: -16,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  tipDescription: {
    fontSize: 12,
    color: '#666',
  },
});

export default ExerciseDetailScreen;
