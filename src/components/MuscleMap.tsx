import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import Svg, { Path, G } from 'react-native-svg';
import { MuscleGroup } from '../types';

interface MuscleMapProps {
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  width?: number;
  height?: number;
}

const MuscleMap: React.FC<MuscleMapProps> = ({
  primaryMuscles,
  secondaryMuscles,
  width = 200,
  height = 280,
}) => {
  const getMuscleColor = (muscle: MuscleGroup): string => {
    if (primaryMuscles.includes(muscle)) {
      return '#4CAF50'; // Green for primary
    }
    if (secondaryMuscles.includes(muscle)) {
      return '#FFA726'; // Orange for secondary
    }
    return '#E0E0E0'; // Grey for inactive
  };

  return (
    <View style={styles.container}>
      <View style={styles.bodyContainer}>
        {/* Front View */}
        <View style={styles.viewContainer}>
          <Text variant="labelSmall" style={styles.viewLabel}>Front</Text>
          <Svg width={width / 2 - 10} height={height} viewBox="0 0 100 140">
            {/* Head */}
            <Path
              d="M50,5 C58,5 64,12 64,20 C64,28 58,35 50,35 C42,35 36,28 36,20 C36,12 42,5 50,5"
              fill="#BDBDBD"
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Neck */}
            <Path
              d="M45,35 L55,35 L55,42 L45,42 Z"
              fill="#BDBDBD"
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Shoulders */}
            <Path
              d="M25,42 C30,38 40,40 45,42 L45,52 C40,50 30,48 25,52 Z"
              fill={getMuscleColor('shoulders')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M75,42 C70,38 60,40 55,42 L55,52 C60,50 70,48 75,52 Z"
              fill={getMuscleColor('shoulders')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Chest */}
            <Path
              d="M35,45 C40,42 60,42 65,45 L65,65 C60,70 40,70 35,65 Z"
              fill={getMuscleColor('chest')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Abs */}
            <Path
              d="M38,65 L62,65 L60,95 L40,95 Z"
              fill={getMuscleColor('abs')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Obliques */}
            <Path
              d="M35,65 L38,65 L40,95 L35,95 Z"
              fill={getMuscleColor('obliques')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M65,65 L62,65 L60,95 L65,95 Z"
              fill={getMuscleColor('obliques')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Biceps */}
            <Path
              d="M20,52 C22,50 28,50 30,52 L32,72 C30,74 24,74 22,72 Z"
              fill={getMuscleColor('biceps')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M80,52 C78,50 72,50 70,52 L68,72 C70,74 76,74 78,72 Z"
              fill={getMuscleColor('biceps')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Forearms */}
            <Path
              d="M22,72 L32,72 L35,95 L20,95 Z"
              fill={getMuscleColor('forearms')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M78,72 L68,72 L65,95 L80,95 Z"
              fill={getMuscleColor('forearms')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Quads */}
            <Path
              d="M38,95 L50,95 L48,130 L35,130 Z"
              fill={getMuscleColor('quads')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M62,95 L50,95 L52,130 L65,130 Z"
              fill={getMuscleColor('quads')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
          </Svg>
        </View>

        {/* Back View */}
        <View style={styles.viewContainer}>
          <Text variant="labelSmall" style={styles.viewLabel}>Back</Text>
          <Svg width={width / 2 - 10} height={height} viewBox="0 0 100 140">
            {/* Head */}
            <Path
              d="M50,5 C58,5 64,12 64,20 C64,28 58,35 50,35 C42,35 36,28 36,20 C36,12 42,5 50,5"
              fill="#BDBDBD"
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Neck */}
            <Path
              d="M45,35 L55,35 L55,42 L45,42 Z"
              fill="#BDBDBD"
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Traps */}
            <Path
              d="M35,42 C42,38 58,38 65,42 L60,52 L40,52 Z"
              fill={getMuscleColor('traps')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Shoulders (rear) */}
            <Path
              d="M25,42 C30,38 38,40 40,45 L35,55 C30,52 26,50 25,52 Z"
              fill={getMuscleColor('shoulders')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M75,42 C70,38 62,40 60,45 L65,55 C70,52 74,50 75,52 Z"
              fill={getMuscleColor('shoulders')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Lats */}
            <Path
              d="M35,52 L40,52 L42,75 L35,80 Z"
              fill={getMuscleColor('lats')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M65,52 L60,52 L58,75 L65,80 Z"
              fill={getMuscleColor('lats')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Back (middle) */}
            <Path
              d="M40,52 L60,52 L58,80 L42,80 Z"
              fill={getMuscleColor('back')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Triceps */}
            <Path
              d="M20,52 C22,50 28,50 30,52 L32,72 C30,74 24,74 22,72 Z"
              fill={getMuscleColor('triceps')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M80,52 C78,50 72,50 70,52 L68,72 C70,74 76,74 78,72 Z"
              fill={getMuscleColor('triceps')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Glutes */}
            <Path
              d="M35,80 L65,80 L62,100 L38,100 Z"
              fill={getMuscleColor('glutes')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Hamstrings */}
            <Path
              d="M38,100 L50,100 L48,130 L35,130 Z"
              fill={getMuscleColor('hamstrings')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M62,100 L50,100 L52,130 L65,130 Z"
              fill={getMuscleColor('hamstrings')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />

            {/* Calves */}
            <Path
              d="M37,130 L47,130 L45,138 L38,138 Z"
              fill={getMuscleColor('calves')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
            <Path
              d="M63,130 L53,130 L55,138 L62,138 Z"
              fill={getMuscleColor('calves')}
              stroke="#9E9E9E"
              strokeWidth="0.5"
            />
          </Svg>
        </View>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#4CAF50' }]} />
          <Text variant="labelSmall" style={styles.legendText}>Primary</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#FFA726' }]} />
          <Text variant="labelSmall" style={styles.legendText}>Secondary</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 8,
  },
  bodyContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
  },
  viewContainer: {
    alignItems: 'center',
  },
  viewLabel: {
    color: '#666',
    marginBottom: 8,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  legendText: {
    color: '#666',
  },
});

export default MuscleMap;
