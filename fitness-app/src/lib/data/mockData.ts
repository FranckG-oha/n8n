import { Exercise, ExerciseCollection, Program, UserProfile } from '../types';
import { generateId } from '../utils';

// Exercices de démonstration
export const mockExercises: Exercise[] = [
  {
    id: generateId(),
    name: "Pompes classiques",
    description: "Exercice de base pour développer la force du haut du corps",
    videoUrl: "https://youtu.be/IODxDxX7oi4",
    timestamp: "30s",
    source: "programme-principal",
    muscleGroups: {
      primary: ["pectoraux"],
      secondary: ["triceps", "epaules", "core"]
    },
    category: "force",
    tags: ["poids-du-corps", "debutant", "haut-du-corps"],
    difficulty: 2,
    equipment: ["poids-du-corps"],
    programData: {
      week: 1,
      session: "Force Haut du Corps",
      sets: 3,
      reps: "8-12",
      rest: 90,
      tempo: "2-1-2"
    }
  },
  {
    id: generateId(),
    name: "Squats au poids du corps",
    description: "Mouvement fondamental pour les jambes et les fessiers",
    videoUrl: "https://youtu.be/aclHkVaku9U",
    timestamp: "45s",
    source: "programme-principal",
    muscleGroups: {
      primary: ["quadriceps", "fessiers"],
      secondary: ["ischio-jambiers", "core"]
    },
    category: "force",
    tags: ["poids-du-corps", "jambes", "fonctionnel"],
    difficulty: 2,
    equipment: ["poids-du-corps"],
    programData: {
      week: 1,
      session: "Force Bas du Corps",
      sets: 3,
      reps: "12-15",
      rest: 90
    }
  },
  {
    id: generateId(),
    name: "Planche (gainage)",
    description: "Exercice isométrique pour renforcer le core",
    videoUrl: "https://youtu.be/pSHjTRCQxIw",
    timestamp: "20s",
    source: "programme-principal",
    muscleGroups: {
      primary: ["core", "abdominaux"],
      secondary: ["epaules", "dos"]
    },
    category: "force",
    tags: ["gainage", "isometrique", "core"],
    difficulty: 3,
    equipment: ["tapis"],
    programData: {
      week: 1,
      session: "Core & Stabilité",
      sets: 3,
      reps: "30-60s",
      rest: 60
    }
  },
  {
    id: generateId(),
    name: "CARs Épaules",
    description: "Rotations articulaires contrôlées pour les épaules",
    videoUrl: "https://youtu.be/velPc7_mFsk",
    timestamp: "120s",
    source: "pdf-exercices",
    muscleGroups: {
      primary: ["epaules"],
      secondary: ["cou"]
    },
    category: "mobilité",
    tags: ["mobilite", "preventif", "echauffement"],
    difficulty: 1,
    equipment: ["aucun"]
  },
  {
    id: generateId(),
    name: "90/90 Position Hip Stretch",
    description: "Étirement profond des hanches en position 90/90",
    videoUrl: "https://youtu.be/velPc7_mFsk",
    timestamp: "350s",
    source: "pdf-exercices",
    muscleGroups: {
      primary: ["hanches"],
      secondary: ["fessiers"]
    },
    category: "mobilité",
    tags: ["etirement", "hanches", "mobilite"],
    difficulty: 2,
    equipment: ["tapis"]
  },
  {
    id: generateId(),
    name: "Gainage Lent Anatoly",
    description: "Planche avec tempo très lent selon la méthode Anatoly",
    videoUrl: "https://youtu.be/pSHjTRCQxIw",
    timestamp: "60s",
    source: "anatoly",
    muscleGroups: {
      primary: ["core"],
      secondary: ["epaules", "dos"]
    },
    category: "anatoly",
    tags: ["anatoly", "gainage", "tempo-lent"],
    difficulty: 4,
    equipment: ["tapis"],
    programData: {
      week: 0,
      session: "Méthode Anatoly",
      sets: 3,
      reps: "15-20",
      rest: 120,
      tempo: "3-4 sec/rep",
      notes: "Tempo très lent, concentration maximale"
    }
  },
  {
    id: generateId(),
    name: "Burpees",
    description: "Exercice complet combinant force et cardio",
    videoUrl: "https://youtu.be/auBLPXO8Fww",
    timestamp: "15s",
    source: "pdf-exercices",
    muscleGroups: {
      primary: ["tout-le-corps"],
      secondary: []
    },
    category: "cardio",
    tags: ["cardio", "hiit", "poids-du-corps"],
    difficulty: 4,
    equipment: ["poids-du-corps"]
  },
  {
    id: generateId(),
    name: "Mountain Climbers",
    description: "Exercice cardio intense pour le core et les jambes",
    videoUrl: "https://youtu.be/nmwgirgXLYM",
    source: "pdf-exercices",
    muscleGroups: {
      primary: ["core"],
      secondary: ["epaules", "quadriceps"]
    },
    category: "cardio",
    tags: ["cardio", "core", "intensite"],
    difficulty: 3,
    equipment: ["poids-du-corps"]
  },
  {
    id: generateId(),
    name: "Étirement Ischio-jambiers",
    description: "Étirement passif pour assouplir les ischio-jambiers",
    videoUrl: "https://youtu.be/velPc7_mFsk",
    timestamp: "500s",
    source: "pdf-exercices",
    muscleGroups: {
      primary: ["ischio-jambiers"],
      secondary: []
    },
    category: "étirement",
    tags: ["etirement", "recuperation", "jambes"],
    difficulty: 1,
    equipment: ["tapis"]
  },
  {
    id: generateId(),
    name: "Dips entre chaises",
    description: "Exercice pour développer la force des triceps",
    videoUrl: "https://youtu.be/0326dy_-CzM",
    source: "pdf-exercices",
    muscleGroups: {
      primary: ["triceps"],
      secondary: ["pectoraux", "epaules"]
    },
    category: "force",
    tags: ["triceps", "haut-du-corps", "equipement-minimal"],
    difficulty: 3,
    equipment: ["chaise"]
  }
];

// Collections par défaut
export const mockCollections: ExerciseCollection[] = [
  {
    id: 'anatoly-complete',
    name: 'Méthode Anatoly Complète',
    description: 'Tous les exercices de gainage et renforcement avec tempo lent',
    exerciseIds: mockExercises
      .filter(ex => ex.source === 'anatoly')
      .map(ex => ex.id),
    isDefault: true,
    color: '#F59E0B',
    icon: '💪'
  },
  {
    id: 'mobilite-quotidienne',
    name: 'Mobilité Quotidienne',
    description: 'Exercices de mobilité pour tous les jours',
    exerciseIds: mockExercises
      .filter(ex => ex.category === 'mobilité')
      .map(ex => ex.id),
    isDefault: true,
    color: '#10B981',
    icon: '🤸‍♂️'
  },
  {
    id: 'sans-equipement',
    name: 'Sans Équipement',
    description: 'Exercices au poids du corps uniquement',
    exerciseIds: mockExercises
      .filter(ex => ex.equipment.includes('poids-du-corps') || ex.equipment.includes('aucun'))
      .map(ex => ex.id),
    isDefault: true,
    color: '#7C3AED',
    icon: '🏃‍♂️'
  },
  {
    id: 'cardio-hiit',
    name: 'Cardio HIIT',
    description: 'Exercices cardio haute intensité',
    exerciseIds: mockExercises
      .filter(ex => ex.category === 'cardio')
      .map(ex => ex.id),
    isDefault: true,
    color: '#EF4444',
    icon: '🔥'
  },
  {
    id: 'recuperation',
    name: 'Récupération',
    description: 'Étirements et mobilité pour la récupération',
    exerciseIds: mockExercises
      .filter(ex => ex.category === 'étirement')
      .map(ex => ex.id),
    isDefault: true,
    color: '#06B6D4',
    icon: '🧘‍♂️'
  }
];

// Programme de démonstration
export const mockProgram: Program = {
  id: 'program-4-months',
  name: 'Programme Fitness 4 Mois',
  description: 'Programme complet de remise en forme sur 16 semaines',
  duration: 16,
  startDate: new Date(),
  weeks: [
    {
      weekNumber: 1,
      description: 'Semaine d\'introduction - Apprentissage des mouvements de base',
      sessions: {
        'mardi': {
          id: 'week1-tuesday',
          name: 'Force Haut du Corps',
          description: 'Focus sur les muscles du haut du corps',
          exercises: [
            {
              exerciseId: mockExercises[0].id, // Pompes
              sets: 3,
              reps: "8-12",
              rest: 90,
              notes: "Sur genoux si nécessaire"
            },
            {
              exerciseId: mockExercises[9].id, // Dips
              sets: 3,
              reps: "6-10",
              rest: 90
            }
          ],
          totalDuration: 45,
          category: 'force',
          difficulty: 2
        },
        'jeudi': {
          id: 'week1-thursday',
          name: 'Force Bas du Corps',
          description: 'Développement des jambes et fessiers',
          exercises: [
            {
              exerciseId: mockExercises[1].id, // Squats
              sets: 3,
              reps: "12-15",
              rest: 90
            }
          ],
          totalDuration: 30,
          category: 'force',
          difficulty: 2
        },
        'samedi': {
          id: 'week1-saturday',
          name: 'Mobilité & Core',
          description: 'Travail de la stabilité et mobilité',
          exercises: [
            {
              exerciseId: mockExercises[2].id, // Planche
              sets: 3,
              reps: "30-60s",
              rest: 60
            },
            {
              exerciseId: mockExercises[3].id, // CARs Épaules
              sets: 2,
              reps: "10",
              rest: 30
            }
          ],
          totalDuration: 25,
          category: 'mobilité',
          difficulty: 2
        }
      }
    }
  ]
};

// Profil utilisateur de démonstration
export const mockUserProfile: UserProfile = {
  id: 'user-demo',
  name: 'Alex Martin',
  email: 'alex@fitnesspro.com',
  goals: ['Prise de masse musculaire', 'Amélioration de la mobilité', 'Perte de poids'],
  preferences: {
    equipmentAvailable: ['poids-du-corps', 'haltères', 'tapis', 'chaise'],
    difficultyPreference: 3,
    sessionDuration: 45,
    notifications: true
  },
  stats: {
    totalWorkouts: 42,
    currentStreak: 7,
    longestStreak: 14,
    totalMinutes: 1890,
    weeklyGoal: 4,
    level: 12,
    experience: 780
  }
};

// Suggestions de recherche
export const searchSuggestions = [
  'pompes',
  'squats', 
  'planche',
  'gainage',
  'pectoraux',
  'dos',
  'jambes',
  'mobilité',
  'étirement',
  'cardio',
  'anatoly',
  'sans équipement',
  'débutant',
  'force',
  'hanches',
  'épaules',
  'core',
  'ischio-jambiers',
  'prévention',
  'récupération'
];

// Historique de recherche par défaut
export const defaultSearchHistory = [
  'pompes',
  'mobilité hanches',
  'gainage',
  'étirement dos'
];