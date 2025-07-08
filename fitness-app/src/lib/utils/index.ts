import { Exercise, ExerciseCategory, MuscleGroup, EquipmentType, ExerciseSource } from '../types';

// Fonction pour générer un ID unique
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

// Fonction pour formater la durée
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Fonction pour parser l'URL YouTube et extraire l'ID et timestamp
export function parseYouTubeUrl(url: string): { videoId: string; timestamp?: string } {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/
  ];

  let videoId = '';
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      videoId = match[1];
      break;
    }
  }

  // Extraire le timestamp
  const timeMatch = url.match(/[?&]t=(\d+)/);
  const timestamp = timeMatch ? `${timeMatch[1]}s` : undefined;

  return { videoId, timestamp };
}

// Fonction pour déduire les groupes musculaires à partir du nom de l'exercice
export function deduceMuscleGroups(exerciseName: string): { primary: MuscleGroup[]; secondary: MuscleGroup[] } {
  const name = exerciseName.toLowerCase();
  const primary: MuscleGroup[] = [];
  const secondary: MuscleGroup[] = [];

  // Mapping des mots-clés vers les groupes musculaires
  const muscleMap: Record<string, { primary: MuscleGroup[]; secondary: MuscleGroup[] }> = {
    'pompe': { primary: ['pectoraux'], secondary: ['triceps', 'epaules'] },
    'push': { primary: ['pectoraux'], secondary: ['triceps', 'epaules'] },
    'traction': { primary: ['dos'], secondary: ['biceps'] },
    'pull': { primary: ['dos'], secondary: ['biceps'] },
    'squat': { primary: ['quadriceps'], secondary: ['fessiers'] },
    'fente': { primary: ['quadriceps'], secondary: ['fessiers'] },
    'planche': { primary: ['core'], secondary: ['epaules'] },
    'gainage': { primary: ['core'], secondary: ['dos'] },
    'crunch': { primary: ['abdominaux'], secondary: ['core'] },
    'dips': { primary: ['triceps'], secondary: ['pectoraux'] },
    'burpee': { primary: ['tout-le-corps'], secondary: [] },
    'mountain': { primary: ['core'], secondary: ['epaules'] },
    'jumping': { primary: ['quadriceps'], secondary: ['mollets'] },
    'biceps': { primary: ['biceps'], secondary: [] },
    'triceps': { primary: ['triceps'], secondary: [] },
    'épaule': { primary: ['epaules'], secondary: [] },
    'dos': { primary: ['dos'], secondary: [] },
    'mollet': { primary: ['mollets'], secondary: [] },
    'hanche': { primary: ['hanches'], secondary: ['fessiers'] },
    'cheville': { primary: ['chevilles'], secondary: [] },
    'poignet': { primary: ['poignets'], secondary: [] },
    'cou': { primary: ['cou'], secondary: [] },
    'étirement': { primary: ['tout-le-corps'], secondary: [] },
    'mobilité': { primary: ['tout-le-corps'], secondary: [] },
  };

  // Rechercher les correspondances
  for (const [keyword, muscles] of Object.entries(muscleMap)) {
    if (name.includes(keyword)) {
      primary.push(...muscles.primary);
      secondary.push(...muscles.secondary);
      break;
    }
  }

  // Si aucune correspondance, utiliser des valeurs par défaut
  if (primary.length === 0) {
    primary.push('tout-le-corps');
  }

  return {
    primary: Array.from(new Set(primary)),
    secondary: Array.from(new Set(secondary))
  };
}

// Fonction pour déduire la catégorie d'exercice
export function deduceExerciseCategory(exerciseName: string, description?: string): ExerciseCategory {
  const text = `${exerciseName} ${description || ''}`.toLowerCase();

  if (text.includes('anatoly') || text.includes('gainage lent') || text.includes('3-4 sec')) {
    return 'anatoly';
  }
  if (text.includes('étirement') || text.includes('stretch')) {
    return 'étirement';
  }
  if (text.includes('mobilité') || text.includes('cars') || text.includes('rotation')) {
    return 'mobilité';
  }
  if (text.includes('cardio') || text.includes('jumping') || text.includes('burpee') || text.includes('mountain')) {
    return 'cardio';
  }
  if (text.includes('prévention') || text.includes('blessure')) {
    return 'prévention';
  }

  return 'force';
}

// Fonction pour déduire l'équipement nécessaire
export function deduceEquipment(exerciseName: string, description?: string): EquipmentType[] {
  const text = `${exerciseName} ${description || ''}`.toLowerCase();
  const equipment: EquipmentType[] = [];

  if (text.includes('haltère') || text.includes('dumbbell')) {
    equipment.push('haltères');
  }
  if (text.includes('barre') && !text.includes('traction')) {
    equipment.push('barre');
  }
  if (text.includes('barre de traction') || text.includes('pull-up')) {
    equipment.push('barre-traction');
  }
  if (text.includes('élastique') || text.includes('bande')) {
    equipment.push('élastiques');
  }
  if (text.includes('kettlebell')) {
    equipment.push('kettlebell');
  }
  if (text.includes('ballon') || text.includes('médecine')) {
    equipment.push('ballon-médecine');
  }
  if (text.includes('chaise') || text.includes('dips entre')) {
    equipment.push('chaise');
  }
  if (text.includes('mur') || text.includes('wall')) {
    equipment.push('mur');
  }
  if (text.includes('tapis')) {
    equipment.push('tapis');
  }

  // Si aucun équipement spécifique, c'est du poids du corps
  if (equipment.length === 0) {
    equipment.push('poids-du-corps');
  }

  return equipment;
}

// Fonction pour déduire la difficulté
export function deduceDifficulty(exerciseName: string, description?: string): 1 | 2 | 3 | 4 | 5 {
  const text = `${exerciseName} ${description || ''}`.toLowerCase();

  if (text.includes('débutant') || text.includes('facile') || text.includes('genoux')) {
    return 1;
  }
  if (text.includes('intermédiaire') || text.includes('modéré')) {
    return 3;
  }
  if (text.includes('avancé') || text.includes('difficile') || text.includes('expert')) {
    return 5;
  }
  if (text.includes('pistol') || text.includes('one arm') || text.includes('handstand')) {
    return 5;
  }
  if (text.includes('planche') || text.includes('gainage')) {
    return 2;
  }

  return 2; // Difficulté par défaut
}

// Fonction pour parser un programme depuis un markdown
export function parseProgramMarkdown(markdownContent: string): Exercise[] {
  const exercises: Exercise[] = [];
  const lines = markdownContent.split('\n');
  
  let currentWeek = 1;
  let currentSession = '';

  for (const line of lines) {
    // Détecter les semaines
    const weekMatch = line.match(/#+\s*semaine\s*(\d+)/i);
    if (weekMatch) {
      currentWeek = parseInt(weekMatch[1]);
      continue;
    }

    // Détecter les sessions
    const sessionMatch = line.match(/#+\s*(.+?)\s*$/);
    if (sessionMatch && !line.includes('semaine')) {
      currentSession = sessionMatch[1].trim();
      continue;
    }

    // Détecter les exercices avec format: **Nom** - URL - sets x reps
    const exerciseMatch = line.match(/\*\*(.+?)\*\*\s*-\s*(https?:\/\/[^\s]+)(?:\s*-\s*(\d+)\s*[xX]\s*(.+?))?(?:\s*-\s*(.+?))?$/);
    if (exerciseMatch) {
      const [, name, url, sets, reps, notes] = exerciseMatch;
      const { videoId, timestamp } = parseYouTubeUrl(url);
      
      if (videoId) {
        const exercise: Exercise = {
          id: generateId(),
          name: name.trim(),
          videoUrl: `https://youtu.be/${videoId}`,
          timestamp,
          source: 'programme-principal',
          muscleGroups: deduceMuscleGroups(name),
          category: deduceExerciseCategory(name),
          tags: [currentSession.toLowerCase(), `semaine-${currentWeek}`],
          difficulty: deduceDifficulty(name),
          equipment: deduceEquipment(name),
          programData: {
            week: currentWeek,
            session: currentSession,
            sets: sets ? parseInt(sets) : 3,
            reps: reps || '8-10',
            rest: 90,
            notes: notes?.trim()
          }
        };

        exercises.push(exercise);
      }
    }
  }

  return exercises;
}

// Fonction pour parser la liste d'exercices depuis un PDF (contenu texte)
export function parseExerciseLibraryPDF(pdfContent: string): Exercise[] {
  const exercises: Exercise[] = [];
  const lines = pdfContent.split('\n');

  for (const line of lines) {
    // Format attendu: "Nom - Description - Muscles - URL"
    const exerciseMatch = line.match(/^(.+?)\s*-\s*(.+?)\s*-\s*(.+?)\s*-\s*(https?:\/\/[^\s]+)$/);
    if (exerciseMatch) {
      const [, name, description, muscles, url] = exerciseMatch;
      const { videoId, timestamp } = parseYouTubeUrl(url);
      
      if (videoId) {
        const exercise: Exercise = {
          id: generateId(),
          name: name.trim(),
          description: description.trim(),
          videoUrl: `https://youtu.be/${videoId}`,
          timestamp,
          source: 'pdf-exercices',
          muscleGroups: deduceMuscleGroups(name),
          category: deduceExerciseCategory(name, description),
          tags: muscles.split(',').map(m => m.trim().toLowerCase()),
          difficulty: deduceDifficulty(name, description),
          equipment: deduceEquipment(name, description)
        };

        exercises.push(exercise);
      }
    }
  }

  return exercises;
}

// Fonction pour parser le programme Anatoly
export function parseAnatolyProgramPDF(pdfContent: string): Exercise[] {
  const exercises: Exercise[] = [];
  const lines = pdfContent.split('\n');

  for (const line of lines) {
    // Format Anatoly: exercices avec tempo lent spécifique
    const exerciseMatch = line.match(/^(.+?)\s*-\s*(.+?)\s*-\s*(https?:\/\/[^\s]+)$/);
    if (exerciseMatch) {
      const [, name, description, url] = exerciseMatch;
      const { videoId, timestamp } = parseYouTubeUrl(url);
      
      if (videoId) {
        const exercise: Exercise = {
          id: generateId(),
          name: `${name.trim()} (Anatoly)`,
          description: description.trim(),
          videoUrl: `https://youtu.be/${videoId}`,
          timestamp,
          source: 'anatoly',
          muscleGroups: deduceMuscleGroups(name),
          category: 'anatoly',
          tags: ['anatoly', 'gainage', 'renforcement'],
          difficulty: 3,
          equipment: deduceEquipment(name, description),
          programData: {
            week: 0,
            session: 'Méthode Anatoly',
            sets: 3,
            reps: '15-20',
            rest: 120,
            tempo: '3-4 sec/rep',
            notes: 'Tempo très lent, concentration maximale'
          }
        };

        exercises.push(exercise);
      }
    }
  }

  return exercises;
}

// Fonction pour fusionner tous les exercices et éviter les doublons
export function mergeExercises(exercisesArrays: Exercise[][]): Exercise[] {
  const allExercises = exercisesArrays.flat();
  const uniqueExercises = new Map<string, Exercise>();

  for (const exercise of allExercises) {
    // Utiliser le nom et l'URL comme clé unique
    const key = `${exercise.name.toLowerCase()}-${exercise.videoUrl}`;
    
    if (!uniqueExercises.has(key)) {
      uniqueExercises.set(key, exercise);
    } else {
      // Si l'exercice existe déjà, fusionner les données
      const existing = uniqueExercises.get(key)!;
      uniqueExercises.set(key, {
        ...existing,
        tags: Array.from(new Set([...existing.tags, ...exercise.tags])),
        // Préférer les données du programme principal s'il y en a
        programData: exercise.source === 'programme-principal' ? exercise.programData : existing.programData
      });
    }
  }

  return Array.from(uniqueExercises.values());
}

// Fonction pour créer les collections par défaut
export function createDefaultCollections(): any[] {
  return [
    {
      id: 'anatoly-complete',
      name: 'Méthode Anatoly Complète',
      description: 'Tous les exercices de gainage et renforcement avec tempo lent',
      exerciseIds: [], // À remplir dynamiquement
      isDefault: true,
      color: '#F59E0B',
      icon: '💪'
    },
    {
      id: 'mobilite-quotidienne',
      name: 'Mobilité Quotidienne',
      description: 'Exercices de mobilité pour tous les jours',
      exerciseIds: [],
      isDefault: true,
      color: '#10B981',
      icon: '🤸‍♂️'
    },
    {
      id: 'sans-equipement',
      name: 'Sans Équipement',
      description: 'Exercices au poids du corps uniquement',
      exerciseIds: [],
      isDefault: true,
      color: '#7C3AED',
      icon: '🏃‍♂️'
    },
    {
      id: 'prevention-basketball',
      name: 'Prévention Basketball',
      description: 'Exercices de prévention des blessures pour le basketball',
      exerciseIds: [],
      isDefault: true,
      color: '#EF4444',
      icon: '🏀'
    }
  ];
}