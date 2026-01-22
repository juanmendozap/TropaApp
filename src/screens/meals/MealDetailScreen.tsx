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
  ProgressBar,
} from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { useApp } from '../../context/AppContext';
import { useI18n } from '../../i18n';
import { capitalize } from '../../utils/helpers';

type Props = NativeStackScreenProps<RootStackParamList, 'MealDetail'>;

const MealDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const theme = useTheme();
  const { mealId } = route.params;
  const { getMealById } = useApp();
  const { t } = useI18n();

  const meal = getMealById(mealId);

  if (!meal) {
    return (
      <View style={styles.errorContainer}>
        <Text variant="titleMedium">{t.meals.noMeals}</Text>
      </View>
    );
  }

  const getGoalColor = (goal: string): string => {
    switch (goal) {
      case 'muscle-gain':
        return '#1976d2';
      case 'fat-loss':
        return '#f57c00';
      case 'maintenance':
        return '#388e3c';
      default:
        return '#757575';
    }
  };

  const getGoalLabel = (goal: string): string => {
    switch (goal) {
      case 'muscle-gain':
        return t.meals.muscleGain;
      case 'fat-loss':
        return t.meals.fatLoss;
      case 'maintenance':
        return t.meals.maintenance;
      default:
        return goal;
    }
  };

  const getMealTypeLabel = (type: string): string => {
    switch (type) {
      case 'breakfast':
        return t.meals.breakfast;
      case 'lunch':
        return t.meals.lunch;
      case 'dinner':
        return t.meals.dinner;
      case 'snack':
        return t.meals.snack;
      default:
        return type;
    }
  };

  const getMealTypeIcon = (type: string): string => {
    switch (type) {
      case 'breakfast':
        return 'weather-sunny';
      case 'lunch':
        return 'food';
      case 'dinner':
        return 'food-variant';
      case 'snack':
        return 'food-apple';
      default:
        return 'food';
    }
  };

  // Calculate macro percentages
  const totalMacroGrams = meal.nutrition.protein + meal.nutrition.carbs + meal.nutrition.fats;
  const proteinPercent = (meal.nutrition.protein / totalMacroGrams) * 100;
  const carbsPercent = (meal.nutrition.carbs / totalMacroGrams) * 100;
  const fatsPercent = (meal.nutrition.fats / totalMacroGrams) * 100;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <Surface style={styles.headerSection} elevation={1}>
        <View style={styles.headerTop}>
          <Chip
            icon={getMealTypeIcon(meal.mealType)}
            style={styles.mealTypeChip}
          >
            {getMealTypeLabel(meal.mealType)}
          </Chip>
          <Chip
            style={[styles.goalChip, { backgroundColor: getGoalColor(meal.goal) }]}
            textStyle={{ color: '#fff' }}
          >
            {getGoalLabel(meal.goal)}
          </Chip>
        </View>

        <Text variant="headlineMedium" style={styles.title}>
          {meal.name}
        </Text>

        {/* Calorie Display */}
        <View style={styles.calorieContainer}>
          <Text variant="displaySmall" style={styles.calorieValue}>
            {meal.nutrition.calories}
          </Text>
          <Text variant="bodyLarge" style={styles.calorieLabel}>
            {t.meals.calories.toLowerCase()}
          </Text>
        </View>
      </Surface>

      {/* Nutrition Section */}
      <Surface style={styles.section} elevation={1}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          {t.meals.nutritionFacts}
        </Text>

        {/* Macro Breakdown */}
        <View style={styles.macroGrid}>
          <View style={styles.macroItem}>
            <View style={[styles.macroIndicator, { backgroundColor: '#e53935' }]} />
            <View style={styles.macroInfo}>
              <Text variant="titleLarge" style={styles.macroValue}>
                {meal.nutrition.protein}g
              </Text>
              <Text variant="bodySmall" style={styles.macroLabel}>{t.meals.protein}</Text>
            </View>
          </View>

          <View style={styles.macroItem}>
            <View style={[styles.macroIndicator, { backgroundColor: '#FB8C00' }]} />
            <View style={styles.macroInfo}>
              <Text variant="titleLarge" style={styles.macroValue}>
                {meal.nutrition.carbs}g
              </Text>
              <Text variant="bodySmall" style={styles.macroLabel}>{t.meals.carbs}</Text>
            </View>
          </View>

          <View style={styles.macroItem}>
            <View style={[styles.macroIndicator, { backgroundColor: '#43A047' }]} />
            <View style={styles.macroInfo}>
              <Text variant="titleLarge" style={styles.macroValue}>
                {meal.nutrition.fats}g
              </Text>
              <Text variant="bodySmall" style={styles.macroLabel}>{t.meals.fats}</Text>
            </View>
          </View>
        </View>

        {/* Macro Bar */}
        <View style={styles.macroBar}>
          <View style={[styles.macroSegment, { flex: proteinPercent, backgroundColor: '#e53935' }]} />
          <View style={[styles.macroSegment, { flex: carbsPercent, backgroundColor: '#FB8C00' }]} />
          <View style={[styles.macroSegment, { flex: fatsPercent, backgroundColor: '#43A047' }]} />
        </View>

        {/* Fiber */}
        <View style={styles.fiberRow}>
          <Text variant="bodyMedium">{t.meals.fiber}</Text>
          <Text variant="bodyMedium" style={styles.fiberValue}>
            {meal.nutrition.fiber}g
          </Text>
        </View>
      </Surface>

      {/* Ingredients Section */}
      <Surface style={styles.section} elevation={1}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          {t.meals.ingredients}
        </Text>

        {meal.ingredients.map((ingredient, index) => (
          <View key={index} style={styles.ingredientItem}>
            <View style={styles.bulletPoint} />
            <Text variant="bodyMedium" style={styles.ingredientText}>
              {ingredient}
            </Text>
          </View>
        ))}
      </Surface>

      {/* Instructions Section */}
      <Surface style={styles.section} elevation={1}>
        <Text variant="titleMedium" style={styles.sectionTitle}>
          {t.meals.preparation}
        </Text>

        {meal.instructions.map((instruction, index) => (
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

      {/* Education Tip */}
      <Surface style={[styles.section, styles.lastSection]} elevation={1}>
        <View style={styles.educationBox}>
          <View style={styles.educationHeader}>
            <Text variant="titleMedium" style={styles.educationTitle}>
              {t.meals.nutritionTip}
            </Text>
          </View>
          <Text variant="bodyMedium" style={styles.educationText}>
            {meal.educationTip}
          </Text>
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
  mealTypeChip: {
    backgroundColor: '#f5f5f5',
  },
  goalChip: {
    height: 28,
  },
  title: {
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 16,
  },
  calorieContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  calorieValue: {
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  calorieLabel: {
    color: '#666',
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
  macroGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  macroItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  macroIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
  },
  macroInfo: {
    alignItems: 'flex-start',
  },
  macroValue: {
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  macroLabel: {
    color: '#666',
  },
  macroBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  macroSegment: {
    height: '100%',
  },
  fiberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  fiberValue: {
    fontWeight: '600',
    color: '#1a1a2e',
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1976d2',
    marginTop: 7,
    marginRight: 12,
  },
  ingredientText: {
    flex: 1,
    color: '#444',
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
  educationBox: {
    backgroundColor: '#e8f5e9',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  educationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  educationTitle: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },
  educationText: {
    color: '#1b5e20',
    lineHeight: 22,
  },
});

export default MealDetailScreen;
