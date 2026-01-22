import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Surface, Chip, Avatar } from 'react-native-paper';
import { Meal } from '../types';
import { capitalize } from '../utils/helpers';

interface MealCardProps {
  meal: Meal;
  onPress: () => void;
}

const MealCard: React.FC<MealCardProps> = ({ meal, onPress }) => {
  const getMealTypeIcon = (): string => {
    switch (meal.mealType) {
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

  const getMealTypeColor = (): string => {
    switch (meal.mealType) {
      case 'breakfast':
        return '#FF9800';
      case 'lunch':
        return '#4CAF50';
      case 'dinner':
        return '#2196F3';
      case 'snack':
        return '#9C27B0';
      default:
        return '#757575';
    }
  };

  const getGoalLabel = (): string => {
    switch (meal.goal) {
      case 'muscle-gain':
        return 'Muscle Gain';
      case 'fat-loss':
        return 'Fat Loss';
      case 'maintenance':
        return 'Maintenance';
      default:
        return meal.goal;
    }
  };

  const getGoalColor = (): string => {
    switch (meal.goal) {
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

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Surface style={styles.card} elevation={1}>
        <View style={styles.cardHeader}>
          <Avatar.Icon
            size={44}
            icon={getMealTypeIcon()}
            style={{ backgroundColor: `${getMealTypeColor()}15` }}
            color={getMealTypeColor()}
          />
          <View style={styles.headerText}>
            <Text variant="titleMedium" style={styles.title} numberOfLines={1}>
              {meal.name}
            </Text>
            <View style={styles.badges}>
              <Chip
                style={[styles.typeChip, { backgroundColor: `${getMealTypeColor()}20` }]}
                textStyle={{ color: getMealTypeColor(), fontSize: 10 }}
                compact
              >
                {capitalize(meal.mealType)}
              </Chip>
              <Chip
                style={[styles.goalChip, { backgroundColor: `${getGoalColor()}20` }]}
                textStyle={{ color: getGoalColor(), fontSize: 10 }}
                compact
              >
                {getGoalLabel()}
              </Chip>
            </View>
          </View>
        </View>

        {/* Nutrition Summary */}
        <View style={styles.nutritionRow}>
          <View style={styles.nutritionItem}>
            <Text variant="titleMedium" style={styles.nutritionValue}>
              {meal.nutrition.calories}
            </Text>
            <Text variant="labelSmall" style={styles.nutritionLabel}>
              cal
            </Text>
          </View>
          <View style={styles.nutritionDivider} />
          <View style={styles.nutritionItem}>
            <Text variant="titleMedium" style={[styles.nutritionValue, { color: '#e53935' }]}>
              {meal.nutrition.protein}g
            </Text>
            <Text variant="labelSmall" style={styles.nutritionLabel}>
              protein
            </Text>
          </View>
          <View style={styles.nutritionDivider} />
          <View style={styles.nutritionItem}>
            <Text variant="titleMedium" style={[styles.nutritionValue, { color: '#FB8C00' }]}>
              {meal.nutrition.carbs}g
            </Text>
            <Text variant="labelSmall" style={styles.nutritionLabel}>
              carbs
            </Text>
          </View>
          <View style={styles.nutritionDivider} />
          <View style={styles.nutritionItem}>
            <Text variant="titleMedium" style={[styles.nutritionValue, { color: '#43A047' }]}>
              {meal.nutrition.fats}g
            </Text>
            <Text variant="labelSmall" style={styles.nutritionLabel}>
              fats
            </Text>
          </View>
        </View>

        {/* Ingredients Preview */}
        <View style={styles.ingredientsPreview}>
          <Text variant="bodySmall" style={styles.ingredientsText} numberOfLines={1}>
            {meal.ingredients.slice(0, 3).join(' • ')}
            {meal.ingredients.length > 3 ? ` +${meal.ingredients.length - 3} more` : ''}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text variant="labelSmall" style={styles.viewMore}>
            View recipe & nutrition tips →
          </Text>
        </View>
      </Surface>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 6,
  },
  badges: {
    flexDirection: 'row',
    gap: 6,
  },
  typeChip: {
    height: 22,
  },
  goalChip: {
    height: 22,
  },
  nutritionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  nutritionItem: {
    flex: 1,
    alignItems: 'center',
  },
  nutritionValue: {
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  nutritionLabel: {
    color: '#666',
    marginTop: 2,
  },
  nutritionDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#e0e0e0',
  },
  ingredientsPreview: {
    marginBottom: 12,
  },
  ingredientsText: {
    color: '#666',
    fontStyle: 'italic',
  },
  footer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  viewMore: {
    color: '#1976d2',
    fontWeight: '500',
  },
});

export default MealCard;
