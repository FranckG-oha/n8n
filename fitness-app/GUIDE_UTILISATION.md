# 📖 Guide d'Utilisation - FitnessPro

## 🚀 Démarrage Rapide

### 1. Lancer l'Application
```bash
cd fitness-app
npm run dev
```
Ouvrez http://localhost:3000 dans votre navigateur.

### 2. Première Utilisation
L'application se lance avec des **données de démonstration** comprenant :
- 10 exercices variés
- 5 collections prédéfinies  
- Un profil utilisateur de test
- Stats et progression simulées

## 🧭 Navigation

### Dashboard (Page d'Accueil)
- **Stats en temps réel** : streak, objectifs, temps total
- **Séance du jour** : programme personnalisé
- **Collections rapides** : accès direct aux routines
- **Progression** : niveau et expérience
- **Navigation rapide** : liens vers toutes les sections

### Page Exercices (/exercises)
- **Barre de recherche intelligente** avec suggestions
- **Collections thématiques** : Anatoly, Mobilité, Cardio, etc.
- **Filtres rapides** : Force, Mobilité, Sans équipement, Débutant
- **Vue grille/liste** : adaptable selon vos préférences
- **Actions** : favoris, lecture vidéo, ajout aux routines

## 🔍 Système de Recherche

### Recherche Textuelle
Tapez n'importe quel terme :
- **Nom d'exercice** : "pompes", "squats"
- **Muscle ciblé** : "pectoraux", "dos", "jambes"
- **Catégorie** : "force", "mobilité", "cardio"
- **Équipement** : "sans équipement", "haltères"

### Filtres Rapides (Chips)
Cliquez sur les badges pour filtrer instantanément :
- **Force** : exercices de renforcement
- **Mobilité** : étirements et CARs
- **Cardio** : exercices intensifs
- **Anatoly** : méthode tempo lent
- **Sans équipement** : poids du corps uniquement
- **Débutant** : difficulté 1-2

### Collections Prédéfinies
- 💪 **Méthode Anatoly** : gainage intensif
- 🤸‍♂️ **Mobilité Quotidienne** : routine matinale
- 🏃‍♂️ **Sans Équipement** : entraînement nomade
- 🔥 **Cardio HIIT** : brûleur de calories
- 🧘‍♂️ **Récupération** : étirements relaxants

## 📱 Interface Mobile

### Navigation Bottom
5 onglets toujours accessibles :
- **Dashboard** : vue d'ensemble
- **Programme** : planning hebdomadaire
- **Exercices** : base de données
- **Progression** : stats et graphiques
- **Profil** : paramètres utilisateur

### Gestures et Interactions
- **Tap** : sélectionner un exercice
- **Heart** : ajouter/retirer des favoris
- **Play** : ouvrir la vidéo YouTube
- **Plus** : ajouter à une routine
- **Swipe** : navigation entre exercices (à venir)

## 🎮 Fonctionnalités Gamifiées

### Système de Niveaux
- **XP par séance** complétée
- **Barre de progression** visuelle
- **Paliers de niveaux** avec récompenses

### Streaks et Objectifs
- **Flamme animée** pour les jours consécutifs
- **Objectif hebdomadaire** (par défaut 4 séances)
- **Stats motivantes** : temps total, séances complétées

### Badges et Achievements
- **Progression par exercice** : "+2 reps", "+15s"
- **Badges colorés** par catégorie d'exercice
- **Récompenses** pour les étapes franchies

## 📊 Intégration de Vos Documents

### Étape 1 : Préparer Vos Fichiers

#### Format Programme Principal (Markdown)
```markdown
# Semaine 1

## Lundi - Force Haut du Corps
**Pompes classiques** - https://youtu.be/IODxDxX7oi4?t=30s - 3x8-12 - Commencer sur genoux si nécessaire
**Dips entre chaises** - https://youtu.be/0326dy_-CzM - 3x6-10 - Bien contrôler la descente
**Planche** - https://youtu.be/pSHjTRCQxIw?t=20s - 3x30-60s - Garder le corps aligné

## Mercredi - Force Bas du Corps  
**Squats** - https://youtu.be/aclHkVaku9U?t=45s - 3x12-15 - Descendre jusqu'aux cuisses parallèles
**Fentes** - https://youtu.be/... - 3x10 - Alterner les jambes

# Semaine 2
...
```

#### Format Liste d'Exercices (Texte)
```
CARs Épaules - Rotations articulaires contrôlées pour échauffement - épaules,cou - https://youtu.be/velPc7_mFsk?t=120s
90/90 Hip Stretch - Étirement profond hanches en position assise - hanches,fessiers - https://youtu.be/velPc7_mFsk?t=350s
Burpees - Exercice complet cardio et force - tout-le-corps - https://youtu.be/auBLPXO8Fww?t=15s
```

#### Format Programme Anatoly (Texte)
```
Gainage Lent - Planche avec tempo très lent 3-4 sec par rep - https://youtu.be/pSHjTRCQxIw?t=60s
Squats Anatoly - Squats tempo lent concentration maximale - https://youtu.be/...
```

### Étape 2 : Utiliser les Fonctions de Parsing

#### Ouvrir le Terminal dans fitness-app/
```bash
cd fitness-app
npm run dev
```

#### Modifier le Fichier d'Initialisation
Éditez `src/lib/data/mockData.ts` et remplacez les données de démo :

```typescript
// Remplacer mockExercises par vos données parsées
import { parseProgramMarkdown, parseExerciseLibraryPDF, parseAnatolyProgramPDF, mergeExercises } from '../utils';

// 1. Parser votre programme principal
const programContent = `
# Votre contenu markdown ici
`;
const programExercises = parseProgramMarkdown(programContent);

// 2. Parser votre liste d'exercices  
const libraryContent = `
Votre contenu PDF converti en texte
`;
const libraryExercises = parseExerciseLibraryPDF(libraryContent);

// 3. Parser Anatoly
const anatolyContent = `
Votre programme Anatoly
`;
const anatolyExercises = parseAnatolyProgramPDF(anatolyContent);

// 4. Fusionner toutes les sources
export const realExercises = mergeExercises([
  programExercises,
  libraryExercises, 
  anatolyExercises
]);
```

### Étape 3 : Mettre à Jour les Collections

```typescript
// Mettre à jour les collections avec les vrais IDs
export const realCollections = [
  {
    id: 'anatoly-complete',
    name: 'Méthode Anatoly Complète',
    exerciseIds: realExercises
      .filter(ex => ex.source === 'anatoly')
      .map(ex => ex.id),
    // ... autres propriétés
  }
  // ... autres collections
];
```

### Étape 4 : Configurer le Programme Complet

```typescript
export const realProgram = {
  id: 'program-4-months',
  name: 'Votre Programme 4 Mois',
  duration: 16,
  weeks: [
    {
      weekNumber: 1,
      sessions: {
        'lundi': {
          name: 'Force Haut du Corps',
          exercises: [
            {
              exerciseId: 'id-pompes',
              sets: 3,
              reps: '8-12',
              rest: 90
            }
          ]
        }
        // ... autres sessions
      }
    }
    // ... 15 autres semaines
  ]
};
```

## 🛠 Fonctions Avancées

### Remplacement d'Exercices
L'application peut suggérer des alternatives automatiquement :
```typescript
const alternatives = getAlternativeExercises('id-pompes');
// Retourne exercices similaires (même muscles, même catégorie)
```

### Recherche Intelligente
La fonction de recherche calcule un score de pertinence :
```typescript
const results = searchExercises('hanches', {
  category: ['mobilité'],
  equipment: ['aucun']
});
// Retourne exercices triés par pertinence
```

### Système de Favoris
Persistance automatique avec localStorage :
```typescript
addToFavorites('exercise-id');
removeFromFavorites('exercise-id');
// Synchronisé automatiquement avec l'interface
```

## 🔧 Personnalisation

### Modifier les Couleurs
Éditez `tailwind.config.ts` :
```typescript
colors: {
  primary: '#VotreCouleur',
  secondary: '#VotreCouleur',
  // ...
}
```

### Ajouter des Catégories
Modifiez `src/lib/types/index.ts` :
```typescript
export type ExerciseCategory = 'force' | 'mobilité' | 'cardio' | 'anatoly' | 'votre-categorie';
```

### Personnaliser les Filtres
Éditez la logique dans `src/app/exercises/page.tsx` :
```typescript
const quickFilters = [
  { label: 'Votre Filtre', value: 'votre-valeur', active: false }
  // ...
];
```

## 📈 Prochaines Étapes

1. **Parser vos documents** avec les fonctions fournies
2. **Remplacer les données de démo** par vos vraies données
3. **Tester la recherche** avec vos exercices
4. **Configurer les 16 semaines** de programme
5. **Personnaliser les collections** selon vos besoins

## 🆘 Dépannage

### L'application ne démarre pas
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Les données ne se sauvegardent pas
- Vérifiez que localStorage est activé dans votre navigateur
- Ouvrez les DevTools > Application > Local Storage

### Les vidéos YouTube ne s'ouvrent pas
- Vérifiez le format des URLs (doit être youtu.be ou youtube.com)
- Assurez-vous que les timestamps sont au format "30s", "1m30s", etc.

### Erreurs de parsing
- Vérifiez le format exact de vos documents
- Testez avec des données simplifiées d'abord
- Consultez les exemples dans le guide

## 💡 Conseils d'Optimisation

### Performance
- L'application utilise le lazy loading pour les composants
- Les images YouTube sont chargées à la demande
- Le localStorage est optimisé pour minimiser les re-renders

### UX Mobile
- Testez sur mobile réel, pas seulement en émulation
- Les boutons sont dimensionnés pour les pouces (44px minimum)
- La navigation bottom évite les zones difficiles d'accès

### Données
- Gardez les descriptions d'exercices concises (< 100 caractères)
- Utilisez des tags cohérents pour améliorer la recherche
- Organisez vos collections par objectif utilisateur

---

**🎯 Votre application de fitness premium est prête ! Commencez par explorer les données de démo, puis intégrez progressivement vos propres documents.**