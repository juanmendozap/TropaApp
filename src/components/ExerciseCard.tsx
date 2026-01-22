import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Surface, Chip, Avatar } from 'react-native-paper';
import { Exercise } from '../types';
import { getDifficultyColor, formatMuscleName } from '../utils/helpers';

interface ExerciseCardProps {
  exercise: Exercise;
  onPress: () => void;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onPress }) => {
  const difficultyColor = getDifficultyColor(exercise.difficulty);

  const getCategoryIcon = (): string => {
    return exercise.category === 'resistance-band' ? 'dumbbell' : 'boxing-glove';
  };

  const getCategoryColor = (): string => {
    return exercise.category === 'resistance-band' ? '#1976d2' : '#c2185b';
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Surface style={styles.card} elevation={1}>
        <View style={styles.cardHeader}>
          <Avatar.Icon
            size={44}
            icon={getCategoryIcon()}
            style={{ backgroundColor: `${getCategoryColor()}15` }}
            color={getCategoryColor()}
          />
          <View style={styles.headerText}>
            <Text variant="titleMedium" style={styles.title} numberOfLines={1}>
              {exercise.name}
            </Text>
            <Text variant="bodySmall" style={styles.subcategory}>
              {exercise.subcategory}
            </Text>
          </View>
          <Chip
            style={[styles.difficultyChip, { backgroundColor: difficultyColor }]}
            textStyle={styles.difficultyText}
            compact
          >
            {exercise.difficulty.charAt(0).toUpperCase()}
          </Chip>
        </View>

        <Text variant="bodyMedium" style={styles.description} numberOfLines={2}>
          {exercise.description}
        </Text>

        <View style={styles.musclesContainer}>
          <Text variant="labelSmall" style={styles.musclesLabel}>
            Muscles:
          </Text>
          <View style={styles.muscleChips}>
            {exercise.primaryMuscles.slice(0, 3).map((muscle, index) => (
              <Chip
                key={index}
                style={styles.muscleChip}
                textStyle={styles.muscleChipText}
                compact
              >
                {formatMuscleName(muscle)}
              </Chip>
            ))}
            {exercise.primaryMuscles.length > 3 && (
              <Text variant="labelSmall" style={styles.moreText}>
                +{exercise.primaryMuscles.length - 3}
              </Text>
            )}
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.equipmentContainer}>
            <Text variant="labelSmall" style={styles.equipmentLabel}>
              Equipment:
            </Text>
            <Text variant="bodySmall" style={styles.equipmentText} numberOfLines={1}>
              {exercise.equipment}
            </Text>
          </View>
          <Text variant="labelSmall" style={styles.viewMore}>
            View details →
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
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontWeight: '600',
    color: '#1a1a2e',
  },
  subcategory: {
    color: '#666',
    marginTop: 2,
  },
  difficultyChip: {
    height: 28,
    minWidth: 28,
  },
  difficultyText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  description: {
    color: '#555',
    lineHeight: 20,
    marginBottom: 12,
  },
  musclesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  musclesLabel: {
    color: '#666',
    marginRight: 8,
  },
  muscleChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 4,
  },
  muscleChip: {
    height: 24,
    backgroundColor: '#e8f5e9',
  },
  muscleChipText: {
    fontSize: 10,
    color: '#2e7d32',
  },
  moreText: {
    color: '#666',
    marginLeft: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  equipmentContainer: {
    flex: 1,
    marginRight: 8,
  },
  equipmentLabel: {
    color: '#999',
    marginBottom: 2,
  },
  equipmentText: {
    color: '#666',
  },
  viewMore: {
    color: '#1976d2',
    fontWeight: '500',
  },
});

export default ExerciseCard;
