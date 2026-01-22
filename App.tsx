import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { PaperProvider, MD3LightTheme, ActivityIndicator } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';

// Context Providers
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { AppProvider } from './src/context/AppContext';
import { I18nProvider, useI18n } from './src/i18n';

// Types
import { RootStackParamList, TabParamList } from './src/types';

// Auth Screens
import LoginScreen from './src/screens/auth/LoginScreen';
import RegisterScreen from './src/screens/auth/RegisterScreen';

// Main Screens
import HomeScreen from './src/screens/HomeScreen';
import ExerciseListScreen from './src/screens/exercises/ExerciseListScreen';
import ExerciseDetailScreen from './src/screens/exercises/ExerciseDetailScreen';
import MealPlanScreen from './src/screens/meals/MealPlanScreen';
import MealDetailScreen from './src/screens/meals/MealDetailScreen';
import GroupChatScreen from './src/screens/community/GroupChatScreen';

// Custom Theme
const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#1976d2',
    secondary: '#f57c00',
    tertiary: '#388e3c',
    background: '#f5f5f5',
    surface: '#ffffff',
    error: '#d32f2f',
  },
};

// Navigation Stacks
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Tab Navigator for authenticated users
const TabNavigator: React.FC = () => {
  const { t } = useI18n();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#1976d2',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingTop: 8,
          paddingBottom: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 4,
        },
        headerStyle: {
          backgroundColor: '#1976d2',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeNavigator}
        options={{
          headerShown: false,
          tabBarLabel: t.nav.home,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ExercisesTab"
        component={ExerciseNavigator}
        options={{
          headerShown: false,
          tabBarLabel: t.nav.exercises,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="dumbbell" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="MealsTab"
        component={MealNavigator}
        options={{
          headerShown: false,
          tabBarLabel: t.nav.meals,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="food-apple" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="CommunityTab"
        component={GroupChatScreen}
        options={{
          title: t.nav.community,
          tabBarLabel: t.nav.community,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="chat" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Home Stack Navigator
const HomeStack = createNativeStackNavigator<RootStackParamList>();

const HomeNavigator: React.FC = () => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1976d2',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen
        name="ExerciseList"
        component={ExerciseListScreen}
        options={{ title: 'Exercise Catalog' }}
      />
      <HomeStack.Screen
        name="ExerciseDetail"
        component={ExerciseDetailScreen}
        options={{ title: 'Exercise Details' }}
      />
      <HomeStack.Screen
        name="MealPlan"
        component={MealPlanScreen}
        options={{ title: 'Meal Plans' }}
      />
      <HomeStack.Screen
        name="MealDetail"
        component={MealDetailScreen}
        options={{ title: 'Meal Details' }}
      />
      <HomeStack.Screen
        name="GroupChat"
        component={GroupChatScreen}
        options={{ title: 'Community Chat' }}
      />
    </HomeStack.Navigator>
  );
};

// Exercise Stack Navigator
const ExerciseStack = createNativeStackNavigator<RootStackParamList>();

const ExerciseNavigator: React.FC = () => {
  return (
    <ExerciseStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1976d2',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <ExerciseStack.Screen
        name="ExerciseList"
        component={ExerciseListScreen}
        options={{ title: 'Exercise Catalog' }}
      />
      <ExerciseStack.Screen
        name="ExerciseDetail"
        component={ExerciseDetailScreen}
        options={{ title: 'Exercise Details' }}
      />
    </ExerciseStack.Navigator>
  );
};

// Meal Stack Navigator
const MealStack = createNativeStackNavigator<RootStackParamList>();

const MealNavigator: React.FC = () => {
  return (
    <MealStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1976d2',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <MealStack.Screen
        name="MealPlan"
        component={MealPlanScreen}
        options={{ title: 'Meal Plans' }}
      />
      <MealStack.Screen
        name="MealDetail"
        component={MealDetailScreen}
        options={{ title: 'Meal Details' }}
      />
    </MealStack.Navigator>
  );
};

// Auth Stack Navigator
const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
};

// Loading Screen
const LoadingScreen: React.FC = () => {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#1976d2" />
    </View>
  );
};

// Main App Navigator
const AppNavigator: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <TabNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

// Root App Component
export default function App() {
  return (
    <PaperProvider theme={theme}>
      <I18nProvider>
        <AuthProvider>
          <AppProvider>
            <StatusBar style="light" />
            <AppNavigator />
          </AppProvider>
        </AuthProvider>
      </I18nProvider>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});
