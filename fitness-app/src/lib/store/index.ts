import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  AppState, 
  Exercise, 
  Program, 
  ExerciseProgress, 
  UserProfile,
  WorkoutSessionState,
  ExerciseCollection,
  SearchFilters,
  SearchResult
} from '../types';

interface FitnessStore extends AppState {
  // Actions pour les exercices
  setExercises: (exercises: Exercise[]) => void;
  addExercise: (exercise: Exercise) => void;
  updateExercise: (id: string, exercise: Partial<Exercise>) => void;
  searchExercises: (query: string, filters?: SearchFilters) => SearchResult[];
  
  // Actions pour le programme
  setProgram: (program: Program) => void;
  
  // Actions pour les favoris
  addToFavorites: (exerciseId: string) => void;
  removeFromFavorites: (exerciseId: string) => void;
  
  // Actions pour les collections
  setCollections: (collections: ExerciseCollection[]) => void;
  addCollection: (collection: ExerciseCollection) => void;
  updateCollection: (id: string, collection: Partial<ExerciseCollection>) => void;
  
  // Actions pour le profil utilisateur
  setUser: (user: UserProfile) => void;
  updateUserStats: (stats: Partial<UserProfile['stats']>) => void;
  
  // Actions pour les sessions d'entraînement
  setWorkoutSession: (session: WorkoutSessionState) => void;
  startWorkout: (sessionId: string) => void;
  completeExercise: (exerciseIndex: number, setIndex: number) => void;
  endWorkout: () => void;
  
  // Actions pour le progrès
  addProgress: (progress: ExerciseProgress) => void;
  getProgressByExercise: (exerciseId: string) => ExerciseProgress[];
  
  // Utilitaires
  getExerciseById: (id: string) => Exercise | undefined;
  getExercisesByMuscleGroup: (muscleGroup: string) => Exercise[];
  getAlternativeExercises: (exerciseId: string) => Exercise[];
}

export const useFitnessStore = create<FitnessStore>()(
  persist(
    (set, get) => ({
      // État initial
      user: null,
      currentProgram: null,
      workoutSession: {
        currentExerciseIndex: 0,
        currentSet: 0,
        timer: {
          isRunning: false,
          timeLeft: 0,
          totalTime: 0,
          type: 'preparation'
        },
        completed: false
      },
      exercises: [],
      collections: [],
      progress: [],
      favorites: [],

      // Actions pour les exercices
      setExercises: (exercises) => 
        set({ exercises }),

      addExercise: (exercise) => 
        set((state) => ({ 
          exercises: [...state.exercises, exercise] 
        })),

      updateExercise: (id, exerciseUpdate) =>
        set((state) => ({
          exercises: state.exercises.map(ex => 
            ex.id === id ? { ...ex, ...exerciseUpdate } : ex
          )
        })),

      searchExercises: (query, filters = {}) => {
        const { exercises } = get();
        const lowerQuery = query.toLowerCase();
        
        return exercises
          .filter(exercise => {
            // Filtrage par recherche textuelle
            const matchesQuery = !query || 
              exercise.name.toLowerCase().includes(lowerQuery) ||
              exercise.description?.toLowerCase().includes(lowerQuery) ||
              exercise.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
              exercise.muscleGroups.primary.some(muscle => muscle.toLowerCase().includes(lowerQuery)) ||
              exercise.muscleGroups.secondary.some(muscle => muscle.toLowerCase().includes(lowerQuery));

            // Filtrage par catégorie
            const matchesCategory = !filters.category?.length || 
              filters.category.includes(exercise.category);

            // Filtrage par groupes musculaires
            const matchesMuscles = !filters.muscleGroups?.length ||
              filters.muscleGroups.some(muscle =>
                exercise.muscleGroups.primary.includes(muscle) ||
                exercise.muscleGroups.secondary.includes(muscle)
              );

            // Filtrage par équipement
            const matchesEquipment = !filters.equipment?.length ||
              filters.equipment.some(eq => exercise.equipment.includes(eq));

            // Filtrage par difficulté
            const matchesDifficulty = !filters.difficulty?.length ||
              filters.difficulty.includes(exercise.difficulty);

            // Filtrage par source
            const matchesSource = !filters.source?.length ||
              filters.source.includes(exercise.source);

            return matchesQuery && matchesCategory && matchesMuscles && 
                   matchesEquipment && matchesDifficulty && matchesSource;
          })
          .map(exercise => ({
            exercise,
            relevanceScore: calculateRelevanceScore(exercise, lowerQuery),
            matchedFields: getMatchedFields(exercise, lowerQuery)
          }))
          .sort((a, b) => b.relevanceScore - a.relevanceScore);
      },

      // Actions pour le programme
      setProgram: (program) => 
        set({ currentProgram: program }),

      // Actions pour les favoris
      addToFavorites: (exerciseId) =>
        set((state) => ({
          favorites: state.favorites.includes(exerciseId) 
            ? state.favorites 
            : [...state.favorites, exerciseId]
        })),

      removeFromFavorites: (exerciseId) =>
        set((state) => ({
          favorites: state.favorites.filter(id => id !== exerciseId)
        })),

      // Actions pour les collections
      setCollections: (collections) => 
        set({ collections }),

      addCollection: (collection) =>
        set((state) => ({
          collections: [...state.collections, collection]
        })),

      updateCollection: (id, collectionUpdate) =>
        set((state) => ({
          collections: state.collections.map(col =>
            col.id === id ? { ...col, ...collectionUpdate } : col
          )
        })),

      // Actions pour le profil utilisateur
      setUser: (user) => 
        set({ user }),

      updateUserStats: (stats) =>
        set((state) => ({
          user: state.user ? {
            ...state.user,
            stats: { ...state.user.stats, ...stats }
          } : null
        })),

      // Actions pour les sessions d'entraînement
      setWorkoutSession: (session) => 
        set({ workoutSession: session }),

      startWorkout: (sessionId) =>
        set({
          workoutSession: {
            currentSessionId: sessionId,
            currentExerciseIndex: 0,
            currentSet: 0,
            startTime: new Date(),
            endTime: undefined,
            timer: {
              isRunning: false,
              timeLeft: 0,
              totalTime: 0,
              type: 'preparation'
            },
            completed: false
          }
        }),

      completeExercise: (exerciseIndex, setIndex) =>
        set((state) => ({
          workoutSession: {
            ...state.workoutSession,
            currentExerciseIndex: exerciseIndex,
            currentSet: setIndex
          }
        })),

      endWorkout: () =>
        set((state) => ({
          workoutSession: {
            ...state.workoutSession,
            endTime: new Date(),
            completed: true
          }
        })),

      // Actions pour le progrès
      addProgress: (progress) =>
        set((state) => ({
          progress: [...state.progress, progress]
        })),

      getProgressByExercise: (exerciseId) => {
        const { progress } = get();
        return progress
          .filter(p => p.exerciseId === exerciseId)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      },

      // Utilitaires
      getExerciseById: (id) => {
        const { exercises } = get();
        return exercises.find(exercise => exercise.id === id);
      },

      getExercisesByMuscleGroup: (muscleGroup) => {
        const { exercises } = get();
        return exercises.filter(exercise =>
          exercise.muscleGroups.primary.includes(muscleGroup as any) ||
          exercise.muscleGroups.secondary.includes(muscleGroup as any)
        );
      },

      getAlternativeExercises: (exerciseId) => {
        const { exercises } = get();
        const targetExercise = exercises.find(ex => ex.id === exerciseId);
        
        if (!targetExercise) return [];

        return exercises.filter(exercise => 
          exercise.id !== exerciseId &&
          exercise.category === targetExercise.category &&
          exercise.muscleGroups.primary.some(muscle =>
            targetExercise.muscleGroups.primary.includes(muscle)
          )
        );
      },
    }),
    {
      name: 'fitness-store',
      partialize: (state) => ({
        user: state.user,
        favorites: state.favorites,
        progress: state.progress,
        collections: state.collections.filter(c => !c.isDefault),
      }),
    }
  )
);

// Fonctions utilitaires pour la recherche
function calculateRelevanceScore(exercise: Exercise, query: string): number {
  let score = 0;
  
  if (exercise.name.toLowerCase().includes(query)) score += 10;
  if (exercise.description?.toLowerCase().includes(query)) score += 5;
  if (exercise.tags.some(tag => tag.toLowerCase().includes(query))) score += 3;
  if (exercise.muscleGroups.primary.some(muscle => muscle.toLowerCase().includes(query))) score += 8;
  if (exercise.muscleGroups.secondary.some(muscle => muscle.toLowerCase().includes(query))) score += 4;
  
  return score;
}

function getMatchedFields(exercise: Exercise, query: string): string[] {
  const fields: string[] = [];
  
  if (exercise.name.toLowerCase().includes(query)) fields.push('name');
  if (exercise.description?.toLowerCase().includes(query)) fields.push('description');
  if (exercise.tags.some(tag => tag.toLowerCase().includes(query))) fields.push('tags');
  if (exercise.muscleGroups.primary.some(muscle => muscle.toLowerCase().includes(query))) fields.push('primaryMuscles');
  if (exercise.muscleGroups.secondary.some(muscle => muscle.toLowerCase().includes(query))) fields.push('secondaryMuscles');
  
  return fields;
}