import {
  collection,
  doc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
} from 'firebase/firestore';
import { firestore } from './firebase';
import { Exercise } from '../types';
import exercisesData from '../data/exercises.json';

const EXERCISES_COLLECTION = 'exercises';

// Get all exercises from local data (fallback to JSON if Firestore fails)
export const getAllExercises = async (): Promise<Exercise[]> => {
  try {
    const exercisesRef = collection(firestore, EXERCISES_COLLECTION);
    const snapshot = await getDocs(exercisesRef);

    if (snapshot.empty) {
      // Return local data if Firestore is empty
      return exercisesData as Exercise[];
    }

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Exercise[];
  } catch (error) {
    // Fallback to local JSON data
    console.log('Using local exercise data');
    return exercisesData as Exercise[];
  }
};

// Get exercise by ID
export const getExerciseById = async (exerciseId: string): Promise<Exercise | null> => {
  try {
    const exerciseRef = doc(firestore, EXERCISES_COLLECTION, exerciseId);
    const snapshot = await getDoc(exerciseRef);

    if (snapshot.exists()) {
      return { id: snapshot.id, ...snapshot.data() } as Exercise;
    }

    // Fallback to local data
    const localExercise = (exercisesData as Exercise[]).find(ex => ex.id === exerciseId);
    return localExercise || null;
  } catch (error) {
    // Fallback to local data
    const localExercise = (exercisesData as Exercise[]).find(ex => ex.id === exerciseId);
    return localExercise || null;
  }
};

// Get exercises by category
export const getExercisesByCategory = async (
  category: 'resistance-band' | 'boxing'
): Promise<Exercise[]> => {
  try {
    const exercisesRef = collection(firestore, EXERCISES_COLLECTION);
    const q = query(exercisesRef, where('category', '==', category));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      // Return filtered local data
      return (exercisesData as Exercise[]).filter(ex => ex.category === category);
    }

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Exercise[];
  } catch (error) {
    // Fallback to filtered local data
    return (exercisesData as Exercise[]).filter(ex => ex.category === category);
  }
};

// Get exercises by difficulty
export const getExercisesByDifficulty = async (
  difficulty: 'beginner' | 'intermediate' | 'advanced'
): Promise<Exercise[]> => {
  try {
    const exercisesRef = collection(firestore, EXERCISES_COLLECTION);
    const q = query(exercisesRef, where('difficulty', '==', difficulty));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return (exercisesData as Exercise[]).filter(ex => ex.difficulty === difficulty);
    }

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Exercise[];
  } catch (error) {
    return (exercisesData as Exercise[]).filter(ex => ex.difficulty === difficulty);
  }
};

// Get exercises by muscle group
export const getExercisesByMuscle = async (muscle: string): Promise<Exercise[]> => {
  try {
    // Firestore doesn't support array-contains on multiple fields easily,
    // so we'll filter locally
    const allExercises = await getAllExercises();
    return allExercises.filter(
      ex =>
        ex.primaryMuscles.includes(muscle as any) ||
        ex.secondaryMuscles.includes(muscle as any)
    );
  } catch (error) {
    return (exercisesData as Exercise[]).filter(
      ex =>
        ex.primaryMuscles.includes(muscle as any) ||
        ex.secondaryMuscles.includes(muscle as any)
    );
  }
};

// Search exercises by name
export const searchExercises = async (searchTerm: string): Promise<Exercise[]> => {
  const allExercises = await getAllExercises();
  const lowercaseTerm = searchTerm.toLowerCase();

  return allExercises.filter(
    ex =>
      ex.name.toLowerCase().includes(lowercaseTerm) ||
      ex.description.toLowerCase().includes(lowercaseTerm) ||
      ex.subcategory.toLowerCase().includes(lowercaseTerm)
  );
};
