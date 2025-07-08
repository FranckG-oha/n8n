import { useEffect } from 'react';
import { useFitnessStore } from '@/lib/store';
import { 
  mockExercises, 
  mockCollections, 
  mockProgram, 
  mockUserProfile 
} from '@/lib/data/mockData';

export function useInitializeData() {
  const { 
    exercises, 
    setExercises, 
    setCollections, 
    setProgram, 
    setUser,
    user 
  } = useFitnessStore();

  useEffect(() => {
    // Initialiser les exercices s'ils ne sont pas déjà chargés
    if (exercises.length === 0) {
      setExercises(mockExercises);
    }

    // Initialiser les collections
    setCollections(mockCollections);

    // Initialiser le programme
    setProgram(mockProgram);

    // Initialiser l'utilisateur s'il n'existe pas
    if (!user) {
      setUser(mockUserProfile);
    }
  }, [exercises.length, setExercises, setCollections, setProgram, setUser, user]);

  return {
    isInitialized: exercises.length > 0 && user !== null
  };
}