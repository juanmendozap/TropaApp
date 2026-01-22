import {
  collection,
  doc,
  getDocs,
  getDoc,
  query,
  where,
} from 'firebase/firestore';
import { firestore } from './firebase';
import { Meal, DailyMealPlan } from '../types';
import { calculateTotalNutrition } from '../utils/helpers';
import mealsData from '../data/meals.json';

const MEALS_COLLECTION = 'meals';

// Get all meals from local data (fallback to JSON if Firestore fails)
export const getAllMeals = async (): Promise<Meal[]> => {
  try {
    const mealsRef = collection(firestore, MEALS_COLLECTION);
    const snapshot = await getDocs(mealsRef);

    if (snapshot.empty) {
      return mealsData as Meal[];
    }

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Meal[];
  } catch (error) {
    console.log('Using local meal data');
    return mealsData as Meal[];
  }
};

// Get meal by ID
export const getMealById = async (mealId: string): Promise<Meal | null> => {
  try {
    const mealRef = doc(firestore, MEALS_COLLECTION, mealId);
    const snapshot = await getDoc(mealRef);

    if (snapshot.exists()) {
      return { id: snapshot.id, ...snapshot.data() } as Meal;
    }

    const localMeal = (mealsData as Meal[]).find(m => m.id === mealId);
    return localMeal || null;
  } catch (error) {
    const localMeal = (mealsData as Meal[]).find(m => m.id === mealId);
    return localMeal || null;
  }
};

// Get meals by type (breakfast, lunch, dinner, snack)
export const getMealsByType = async (
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
): Promise<Meal[]> => {
  try {
    const mealsRef = collection(firestore, MEALS_COLLECTION);
    const q = query(mealsRef, where('mealType', '==', mealType));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return (mealsData as Meal[]).filter(m => m.mealType === mealType);
    }

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Meal[];
  } catch (error) {
    return (mealsData as Meal[]).filter(m => m.mealType === mealType);
  }
};

// Get meals by goal (muscle-gain, fat-loss, maintenance)
export const getMealsByGoal = async (
  goal: 'muscle-gain' | 'fat-loss' | 'maintenance'
): Promise<Meal[]> => {
  try {
    const mealsRef = collection(firestore, MEALS_COLLECTION);
    const q = query(mealsRef, where('goal', '==', goal));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return (mealsData as Meal[]).filter(m => m.goal === goal);
    }

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Meal[];
  } catch (error) {
    return (mealsData as Meal[]).filter(m => m.goal === goal);
  }
};

// Generate a daily meal plan based on goal
export const generateDailyMealPlan = async (
  goal: 'muscle-gain' | 'fat-loss' | 'maintenance'
): Promise<DailyMealPlan> => {
  const allMeals = await getMealsByGoal(goal);

  const breakfast = allMeals.find(m => m.mealType === 'breakfast');
  const lunch = allMeals.find(m => m.mealType === 'lunch');
  const dinner = allMeals.find(m => m.mealType === 'dinner');
  const snack = allMeals.find(m => m.mealType === 'snack');

  const meals = [breakfast, lunch, dinner, snack].filter(Boolean) as Meal[];

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = days[new Date().getDay()];

  return {
    id: `plan-${Date.now()}`,
    day: today,
    meals,
    totalNutrition: calculateTotalNutrition(meals),
  };
};

// Generate a weekly meal plan
export const generateWeeklyMealPlan = async (
  goal: 'muscle-gain' | 'fat-loss' | 'maintenance'
): Promise<DailyMealPlan[]> => {
  const allMeals = await getMealsByGoal(goal);
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const breakfasts = allMeals.filter(m => m.mealType === 'breakfast');
  const lunches = allMeals.filter(m => m.mealType === 'lunch');
  const dinners = allMeals.filter(m => m.mealType === 'dinner');
  const snacks = allMeals.filter(m => m.mealType === 'snack');

  return days.map((day, index) => {
    const meals = [
      breakfasts[index % breakfasts.length],
      lunches[index % lunches.length],
      dinners[index % dinners.length],
      snacks[index % snacks.length],
    ].filter(Boolean) as Meal[];

    return {
      id: `plan-${day.toLowerCase()}`,
      day,
      meals,
      totalNutrition: calculateTotalNutrition(meals),
    };
  });
};

// Search meals by name or ingredient
export const searchMeals = async (searchTerm: string): Promise<Meal[]> => {
  const allMeals = await getAllMeals();
  const lowercaseTerm = searchTerm.toLowerCase();

  return allMeals.filter(
    meal =>
      meal.name.toLowerCase().includes(lowercaseTerm) ||
      meal.ingredients.some(ing => ing.toLowerCase().includes(lowercaseTerm))
  );
};
