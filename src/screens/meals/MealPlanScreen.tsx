import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  ScrollView,
} from 'react-native';
import {
  Text,
  Chip,
  Surface,
  useTheme,
  ActivityIndicator,
  SegmentedButtons,
} from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, Meal, NutritionInfo } from '../../types';
import { useApp } from '../../context/AppContext';
import { useI18n } from '../../i18n';
import { calculateTotalNutrition } from '../../utils/helpers';
import MealCard from '../../components/MealCard';

type MealPlanScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'MealPlan'
>;

interface Props {
  navigation: MealPlanScreenNavigationProp;
}

type GoalFilter = 'all' | 'muscle-gain' | 'fat-loss' | 'maintenance';
type MealTypeFilter = 'all' | 'breakfast' | 'lunch' | 'dinner' | 'snack';

const MealPlanScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const { meals, isLoading } = useApp();
  const { t } = useI18n();

  const [goalFilter, setGoalFilter] = useState<GoalFilter>('all');
  const [mealTypeFilter, setMealTypeFilter] = useState<MealTypeFilter>('all');

  // Filter meals based on goal and meal type
  const filteredMeals = useMemo(() => {
    let result = meals;

    if (goalFilter !== 'all') {
      result = result.filter(meal => meal.goal === goalFilter);
    }

    if (mealTypeFilter !== 'all') {
      result = result.filter(meal => meal.mealType === mealTypeFilter);
    }

    return result;
  }, [meals, goalFilter, mealTypeFilter]);

  // Calculate total nutrition for filtered meals
  const totalNutrition = useMemo(() => {
    return calculateTotalNutrition(filteredMeals);
  }, [filteredMeals]);

  // Group meals by type for display
  const mealsByType = useMemo(() => {
    const groups: Record<string, Meal[]> = {
      breakfast: [],
      lunch: [],
      dinner: [],
      snack: [],
    };

    filteredMeals.forEach(meal => {
      groups[meal.mealType].push(meal);
    });

    return groups;
  }, [filteredMeals]);

  const handleMealPress = (meal: Meal) => {
    navigation.navigate('MealDetail', { mealId: meal.id });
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
        return t.meals.all;
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>{t.common.loading}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Goal Filter */}
      <Surface style={styles.filterSection} elevation={1}>
        <Text variant="labelLarge" style={styles.filterLabel}>
          {t.meals.yourGoal}
        </Text>
        <View style={styles.chipContainer}>
          <Chip
            selected={goalFilter === 'all'}
            onPress={() => setGoalFilter('all')}
            style={styles.chip}
          >
            {t.meals.all}
          </Chip>
          <Chip
            selected={goalFilter === 'muscle-gain'}
            onPress={() => setGoalFilter('muscle-gain')}
            style={[styles.chip, goalFilter === 'muscle-gain' && styles.muscleChip]}
            icon="arm-flex"
          >
            {t.meals.muscleGain}
          </Chip>
          <Chip
            selected={goalFilter === 'fat-loss'}
            onPress={() => setGoalFilter('fat-loss')}
            style={[styles.chip, goalFilter === 'fat-loss' && styles.fatLossChip]}
            icon="fire"
          >
            {t.meals.fatLoss}
          </Chip>
          <Chip
            selected={goalFilter === 'maintenance'}
            onPress={() => setGoalFilter('maintenance')}
            style={[styles.chip, goalFilter === 'maintenance' && styles.maintenanceChip]}
            icon="scale-balance"
          >
            {t.meals.maintenance}
          </Chip>
        </View>
      </Surface>

      {/* Meal Type Filter */}
      <Surface style={styles.filterSection} elevation={1}>
        <Text variant="labelLarge" style={styles.filterLabel}>
          {t.meals.mealType}
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.chipContainer}>
            <Chip
              selected={mealTypeFilter === 'all'}
              onPress={() => setMealTypeFilter('all')}
              style={styles.chip}
            >
              {t.meals.all}
            </Chip>
            <Chip
              selected={mealTypeFilter === 'breakfast'}
              onPress={() => setMealTypeFilter('breakfast')}
              style={styles.chip}
              icon="weather-sunny"
            >
              {t.meals.breakfast}
            </Chip>
            <Chip
              selected={mealTypeFilter === 'lunch'}
              onPress={() => setMealTypeFilter('lunch')}
              style={styles.chip}
              icon="food"
            >
              {t.meals.lunch}
            </Chip>
            <Chip
              selected={mealTypeFilter === 'dinner'}
              onPress={() => setMealTypeFilter('dinner')}
              style={styles.chip}
              icon="food-variant"
            >
              {t.meals.dinner}
            </Chip>
            <Chip
              selected={mealTypeFilter === 'snack'}
              onPress={() => setMealTypeFilter('snack')}
              style={styles.chip}
              icon="food-apple"
            >
              {t.meals.snack}
            </Chip>
          </View>
        </ScrollView>
      </Surface>

      {/* Nutrition Summary */}
      <Surface style={styles.nutritionSummary} elevation={1}>
        <Text variant="titleMedium" style={styles.nutritionTitle}>
          {t.meals.dailyNutrition}
        </Text>
        <View style={styles.nutritionGrid}>
          <View style={styles.nutritionItem}>
            <Text variant="headlineSmall" style={styles.nutritionValue}>
              {totalNutrition.calories}
            </Text>
            <Text variant="labelSmall" style={styles.nutritionLabel}>{t.meals.calories}</Text>
          </View>
          <View style={styles.nutritionItem}>
            <Text variant="headlineSmall" style={[styles.nutritionValue, { color: '#e53935' }]}>
              {totalNutrition.protein}g
            </Text>
            <Text variant="labelSmall" style={styles.nutritionLabel}>{t.meals.protein}</Text>
          </View>
          <View style={styles.nutritionItem}>
            <Text variant="headlineSmall" style={[styles.nutritionValue, { color: '#FB8C00' }]}>
              {totalNutrition.carbs}g
            </Text>
            <Text variant="labelSmall" style={styles.nutritionLabel}>{t.meals.carbs}</Text>
          </View>
          <View style={styles.nutritionItem}>
            <Text variant="headlineSmall" style={[styles.nutritionValue, { color: '#43A047' }]}>
              {totalNutrition.fats}g
            </Text>
            <Text variant="labelSmall" style={styles.nutritionLabel}>{t.meals.fats}</Text>
          </View>
        </View>
      </Surface>

      {/* Meal Cards */}
      <View style={styles.mealsSection}>
        {filteredMeals.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text variant="titleMedium" style={styles.emptyText}>
              {t.meals.noMeals}
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              {t.meals.adjustFilters}
            </Text>
          </View>
        ) : (
          filteredMeals.map(meal => (
            <MealCard
              key={meal.id}
              meal={meal}
              onPress={() => handleMealPress(meal)}
            />
          ))
        )}
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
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
  filterSection: {
    padding: 16,
    backgroundColor: '#12121a',
    marginBottom: 2,
  },
  filterLabel: {
    marginBottom: 12,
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
  muscleChip: {
    backgroundColor: 'rgba(27, 82, 153, 0.3)',
  },
  fatLossChip: {
    backgroundColor: 'rgba(230, 57, 70, 0.3)',
  },
  maintenanceChip: {
    backgroundColor: 'rgba(34, 197, 94, 0.3)',
  },
  nutritionSummary: {
    padding: 16,
    backgroundColor: '#12121a',
    marginBottom: 8,
  },
  nutritionTitle: {
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  nutritionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  nutritionItem: {
    alignItems: 'center',
  },
  nutritionValue: {
    fontWeight: 'bold',
    color: '#ffffff',
  },
  nutritionLabel: {
    color: '#8a8a8a',
    marginTop: 4,
  },
  mealsSection: {
    padding: 16,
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
  bottomPadding: {
    height: 32,
  },
});

export default MealPlanScreen;
