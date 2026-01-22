import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Surface,
  Avatar,
  Card,
  Button,
  useTheme,
} from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { useI18n, getLocalizedGreeting } from '../i18n';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const { user, logout } = useAuth();
  const { exercises, meals } = useApp();
  const { t } = useI18n();

  const greeting = getLocalizedGreeting(t);

  const bandExercises = exercises.filter(e => e.category === 'resistance-band').length;
  const boxingExercises = exercises.filter(e => e.category === 'boxing').length;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Welcome Header */}
      <Surface style={styles.header} elevation={0}>
        <View style={styles.headerContent}>
          <View style={styles.welcomeSection}>
            <Text variant="bodyLarge" style={styles.greeting}>
              {greeting}
            </Text>
            <Text variant="headlineMedium" style={styles.userName}>
              {user?.displayName || 'Athlete'}
            </Text>
          </View>
          <TouchableOpacity onPress={logout}>
            <Avatar.Text
              size={48}
              label={user?.displayName?.charAt(0).toUpperCase() || 'U'}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>
      </Surface>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <Surface style={styles.statCard} elevation={1}>
          <Text variant="headlineMedium" style={styles.statValue}>
            {exercises.length}
          </Text>
          <Text variant="bodySmall" style={styles.statLabel}>
            {t.home.exercises}
          </Text>
        </Surface>
        <Surface style={styles.statCard} elevation={1}>
          <Text variant="headlineMedium" style={styles.statValue}>
            {meals.length}
          </Text>
          <Text variant="bodySmall" style={styles.statLabel}>
            {t.home.mealOptions}
          </Text>
        </Surface>
      </View>

      {/* Feature Cards */}
      <View style={styles.section}>
        <Text variant="titleLarge" style={styles.sectionTitle}>
          {t.home.explore}
        </Text>

        {/* Exercises Card */}
        <Card style={styles.featureCard} onPress={() => navigation.navigate('ExerciseList')}>
          <Card.Content style={styles.cardContent}>
            <View style={styles.cardIcon}>
              <Avatar.Icon
                size={56}
                icon="dumbbell"
                style={{ backgroundColor: 'rgba(27, 82, 153, 0.2)' }}
                color="#1b5299"
              />
            </View>
            <View style={styles.cardText}>
              <Text variant="titleMedium" style={styles.cardTitle}>
                {t.home.exerciseCatalog}
              </Text>
              <Text variant="bodyMedium" style={styles.cardDescription}>
                {t.home.exerciseCatalogDesc}
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Meals Card */}
        <Card style={styles.featureCard} onPress={() => navigation.navigate('MealPlan')}>
          <Card.Content style={styles.cardContent}>
            <View style={styles.cardIcon}>
              <Avatar.Icon
                size={56}
                icon="food-apple"
                style={{ backgroundColor: 'rgba(34, 197, 94, 0.2)' }}
                color="#22c55e"
              />
            </View>
            <View style={styles.cardText}>
              <Text variant="titleMedium" style={styles.cardTitle}>
                {t.home.mealPlans}
              </Text>
              <Text variant="bodyMedium" style={styles.cardDescription}>
                {t.home.mealPlansDesc}
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Community Card */}
        <Card style={styles.featureCard} onPress={() => navigation.navigate('GroupChat')}>
          <Card.Content style={styles.cardContent}>
            <View style={styles.cardIcon}>
              <Avatar.Icon
                size={56}
                icon="account-group"
                style={{ backgroundColor: 'rgba(230, 57, 70, 0.2)' }}
                color="#e63946"
              />
            </View>
            <View style={styles.cardText}>
              <Text variant="titleMedium" style={styles.cardTitle}>
                {t.home.communityChat}
              </Text>
              <Text variant="bodyMedium" style={styles.cardDescription}>
                {t.home.communityChatDesc}
              </Text>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Categories Section */}
      <View style={styles.section}>
        <Text variant="titleLarge" style={styles.sectionTitle}>
          {t.home.trainingCategories}
        </Text>

        <View style={styles.categoriesGrid}>
          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => navigation.navigate('ExerciseList')}
          >
            <Surface style={[styles.categoryContent, { backgroundColor: 'rgba(27, 82, 153, 0.15)' }]} elevation={0}>
              <Avatar.Icon
                size={48}
                icon="arm-flex"
                style={{ backgroundColor: 'transparent' }}
                color="#1b5299"
              />
              <Text variant="labelLarge" style={[styles.categoryLabel, { color: '#1b5299' }]}>
                {t.home.resistanceBands}
              </Text>
              <Text variant="bodySmall" style={styles.categoryCount}>
                {bandExercises} {t.home.exercisesCount}
              </Text>
            </Surface>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => navigation.navigate('ExerciseList')}
          >
            <Surface style={[styles.categoryContent, { backgroundColor: 'rgba(230, 57, 70, 0.15)' }]} elevation={0}>
              <Avatar.Icon
                size={48}
                icon="boxing-glove"
                style={{ backgroundColor: 'transparent' }}
                color="#e63946"
              />
              <Text variant="labelLarge" style={[styles.categoryLabel, { color: '#e63946' }]}>
                {t.home.boxing}
              </Text>
              <Text variant="bodySmall" style={styles.categoryCount}>
                {boxingExercises} {t.home.exercisesCount}
              </Text>
            </Surface>
          </TouchableOpacity>
        </View>
      </View>

      {/* Motivation Quote */}
      <Surface style={styles.quoteCard} elevation={1}>
        <Text variant="bodyLarge" style={styles.quoteText}>
          {t.home.motivationQuote}
        </Text>
        <Text variant="bodySmall" style={styles.quoteAuthor}>
          {t.home.tropaFitness}
        </Text>
      </Surface>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  header: {
    backgroundColor: '#1b5299',
    padding: 20,
    paddingTop: 48,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeSection: {
    flex: 1,
  },
  greeting: {
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  userName: {
    color: '#fff',
    fontWeight: 'bold',
  },
  avatar: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    marginTop: -20,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#12121a',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1f1f2e',
  },
  statValue: {
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statLabel: {
    color: '#8a8a8a',
    marginTop: 4,
  },
  section: {
    padding: 16,
    paddingTop: 8,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  featureCard: {
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: '#12121a',
    borderWidth: 1,
    borderColor: '#1f1f2e',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  cardIcon: {
    marginRight: 16,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  cardDescription: {
    color: '#8a8a8a',
  },
  categoriesGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  categoryCard: {
    flex: 1,
  },
  categoryContent: {
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1f1f2e',
  },
  categoryLabel: {
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  categoryCount: {
    color: '#8a8a8a',
    marginTop: 4,
  },
  quoteCard: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#1b5299',
  },
  quoteText: {
    color: '#fff',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
  },
  quoteAuthor: {
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    marginTop: 8,
  },
  bottomPadding: {
    height: 32,
  },
});

export default HomeScreen;
