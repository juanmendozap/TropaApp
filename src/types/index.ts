// User types
export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt: Date;
}

// Muscle groups for visualization
export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves'
  | 'lats'
  | 'traps';

// Exercise types
export interface Exercise {
  id: string;
  name: string;
  category: 'resistance-band' | 'boxing';
  subcategory: string;
  description: string;
  instructions: string[];
  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];
  muscleEducation: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment: string;
  imageUrl: string;
}

// Meal types
export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
}

export interface Meal {
  id: string;
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  ingredients: string[];
  instructions: string[];
  nutrition: NutritionInfo;
  educationTip: string;
  imageUrl: string;
  goal: 'muscle-gain' | 'fat-loss' | 'maintenance';
}

export interface DailyMealPlan {
  id: string;
  day: string;
  meals: Meal[];
  totalNutrition: NutritionInfo;
}

// Chat types
export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  text: string;
  timestamp: number;
}

// Navigation types
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  ExerciseList: undefined;
  ExerciseDetail: { exerciseId: string };
  MealPlan: undefined;
  MealDetail: { mealId: string };
  GroupChat: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  ExercisesTab: undefined;
  MealsTab: undefined;
  CommunityTab: undefined;
};

// Context types
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface AppState {
  exercises: Exercise[];
  meals: Meal[];
  isLoading: boolean;
}
