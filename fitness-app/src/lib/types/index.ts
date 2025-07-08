export type MuscleGroup = 
  | 'pectoraux' | 'dos' | 'epaules' | 'biceps' | 'triceps' | 'avant-bras'
  | 'abdominaux' | 'core' | 'obliques' | 'lombaires'
  | 'quadriceps' | 'ischio-jambiers' | 'mollets' | 'fessiers' | 'hanches'
  | 'cou' | 'chevilles' | 'poignets' | 'tout-le-corps';

export type ExerciseCategory = 'force' | 'mobilité' | 'cardio' | 'anatoly' | 'étirement' | 'prévention';

export type ExerciseSource = 'programme-principal' | 'pdf-exercices' | 'anatoly';

export type EquipmentType = 
  | 'aucun' | 'poids-du-corps' | 'haltères' | 'barre' | 'élastiques' 
  | 'kettlebell' | 'ballon-médecine' | 'tapis' | 'chaise' | 'mur' | 'barre-traction';

export interface MuscleGroups {
  primary: MuscleGroup[];
  secondary: MuscleGroup[];
}

export interface VideoInfo {
  url: string;
  timestamp?: string;
  duration?: number;
}

export interface ExerciseProgramData {
  week: number;
  session: string;
  sets: number;
  reps: string | number;
  rest: number; // en secondes
  tempo?: string;
  notes?: string;
  weight?: number;
}

export interface Exercise {
  id: string;
  name: string;
  description?: string;
  videoUrl: string;
  timestamp?: string;
  source: ExerciseSource;
  muscleGroups: MuscleGroups;
  category: ExerciseCategory;
  tags: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  equipment: EquipmentType[];
  programData?: ExerciseProgramData;
  alternatives?: string[]; // IDs d'exercices alternatifs
}

export interface WorkoutSession {
  id: string;
  name: string;
  description?: string;
  exercises: ExerciseInSession[];
  totalDuration?: number;
  category: ExerciseCategory;
  difficulty: 1 | 2 | 3 | 4 | 5;
}

export interface ExerciseInSession {
  exerciseId: string;
  sets: number;
  reps: string | number;
  rest: number;
  weight?: number;
  notes?: string;
  completed?: boolean;
}

export interface WeekProgram {
  weekNumber: number;
  description?: string;
  sessions: {
    [day: string]: WorkoutSession;
  };
}

export interface Program {
  id: string;
  name: string;
  description: string;
  duration: number; // en semaines
  weeks: WeekProgram[];
  startDate?: Date;
}

export interface ExerciseProgress {
  exerciseId: string;
  date: Date;
  sets: number;
  reps: number[];
  weight?: number[];
  duration?: number; // pour les exercices de temps
  notes?: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  mood: 1 | 2 | 3 | 4 | 5;
}

export interface UserStats {
  totalWorkouts: number;
  currentStreak: number;
  longestStreak: number;
  totalMinutes: number;
  weeklyGoal: number;
  level: number;
  experience: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  goals: string[];
  preferences: {
    equipmentAvailable: EquipmentType[];
    difficultyPreference: 1 | 2 | 3 | 4 | 5;
    sessionDuration: number; // en minutes
    notifications: boolean;
  };
  stats: UserStats;
}

export interface SearchFilters {
  category?: ExerciseCategory[];
  muscleGroups?: MuscleGroup[];
  equipment?: EquipmentType[];
  difficulty?: number[];
  source?: ExerciseSource[];
  duration?: { min: number; max: number };
}

export interface ExerciseCollection {
  id: string;
  name: string;
  description: string;
  exerciseIds: string[];
  isDefault: boolean;
  color: string;
  icon: string;
}

export interface TimerState {
  isRunning: boolean;
  timeLeft: number;
  totalTime: number;
  type: 'work' | 'rest' | 'preparation';
}

export interface WorkoutSessionState {
  currentSessionId?: string;
  currentExerciseIndex: number;
  currentSet: number;
  startTime?: Date;
  endTime?: Date;
  timer: TimerState;
  completed: boolean;
}

// États de l'application
export interface AppState {
  user: UserProfile | null;
  currentProgram: Program | null;
  workoutSession: WorkoutSessionState;
  exercises: Exercise[];
  collections: ExerciseCollection[];
  progress: ExerciseProgress[];
  favorites: string[]; // IDs d'exercices
}

// Types pour la recherche et les filtres
export interface SearchResult {
  exercise: Exercise;
  relevanceScore: number;
  matchedFields: string[];
}

export interface SearchState {
  query: string;
  filters: SearchFilters;
  results: SearchResult[];
  isLoading: boolean;
}

// Types pour les statistiques et graphiques
export interface ProgressData {
  date: string;
  value: number;
  exerciseId?: string;
  metric: 'weight' | 'reps' | 'duration' | 'volume';
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    color: string;
  }[];
}