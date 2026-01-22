import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Exercise, Meal, AppState } from '../types';
import { getAllExercises } from '../services/exercises';
import { getAllMeals } from '../services/meals';

// Action types
type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_EXERCISES'; payload: Exercise[] }
  | { type: 'SET_MEALS'; payload: Meal[] }
  | { type: 'SET_DATA'; payload: { exercises: Exercise[]; meals: Meal[] } };

// Initial state
const initialState: AppState = {
  exercises: [],
  meals: [],
  isLoading: true,
};

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_EXERCISES':
      return { ...state, exercises: action.payload };
    case 'SET_MEALS':
      return { ...state, meals: action.payload };
    case 'SET_DATA':
      return {
        ...state,
        exercises: action.payload.exercises,
        meals: action.payload.meals,
        isLoading: false,
      };
    default:
      return state;
  }
};

// Context type
interface AppContextType extends AppState {
  refreshExercises: () => Promise<void>;
  refreshMeals: () => Promise<void>;
  refreshAll: () => Promise<void>;
  getExerciseById: (id: string) => Exercise | undefined;
  getMealById: (id: string) => Meal | undefined;
  filterExercisesByCategory: (category: 'resistance-band' | 'boxing') => Exercise[];
  filterExercisesByDifficulty: (difficulty: 'beginner' | 'intermediate' | 'advanced') => Exercise[];
  filterMealsByGoal: (goal: 'muscle-gain' | 'fat-loss' | 'maintenance') => Meal[];
  filterMealsByType: (type: 'breakfast' | 'lunch' | 'dinner' | 'snack') => Meal[];
}

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load initial data
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const [exercises, meals] = await Promise.all([
        getAllExercises(),
        getAllMeals(),
      ]);
      dispatch({ type: 'SET_DATA', payload: { exercises, meals } });
    } catch (error) {
      console.error('Error loading initial data:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Refresh exercises
  const refreshExercises = async (): Promise<void> => {
    try {
      const exercises = await getAllExercises();
      dispatch({ type: 'SET_EXERCISES', payload: exercises });
    } catch (error) {
      console.error('Error refreshing exercises:', error);
    }
  };

  // Refresh meals
  const refreshMeals = async (): Promise<void> => {
    try {
      const meals = await getAllMeals();
      dispatch({ type: 'SET_MEALS', payload: meals });
    } catch (error) {
      console.error('Error refreshing meals:', error);
    }
  };

  // Refresh all data
  const refreshAll = async (): Promise<void> => {
    await loadInitialData();
  };

  // Get exercise by ID
  const getExerciseById = (id: string): Exercise | undefined => {
    return state.exercises.find(ex => ex.id === id);
  };

  // Get meal by ID
  const getMealById = (id: string): Meal | undefined => {
    return state.meals.find(meal => meal.id === id);
  };

  // Filter exercises by category
  const filterExercisesByCategory = (
    category: 'resistance-band' | 'boxing'
  ): Exercise[] => {
    return state.exercises.filter(ex => ex.category === category);
  };

  // Filter exercises by difficulty
  const filterExercisesByDifficulty = (
    difficulty: 'beginner' | 'intermediate' | 'advanced'
  ): Exercise[] => {
    return state.exercises.filter(ex => ex.difficulty === difficulty);
  };

  // Filter meals by goal
  const filterMealsByGoal = (
    goal: 'muscle-gain' | 'fat-loss' | 'maintenance'
  ): Meal[] => {
    return state.meals.filter(meal => meal.goal === goal);
  };

  // Filter meals by type
  const filterMealsByType = (
    type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  ): Meal[] => {
    return state.meals.filter(meal => meal.mealType === type);
  };

  const value: AppContextType = {
    ...state,
    refreshExercises,
    refreshMeals,
    refreshAll,
    getExerciseById,
    getMealById,
    filterExercisesByCategory,
    filterExercisesByDifficulty,
    filterMealsByGoal,
    filterMealsByType,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Custom hook to use app context
export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
