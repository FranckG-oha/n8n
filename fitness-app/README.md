# FitnessPro - Application d'Entraînement Premium 💪

Une application web moderne de suivi de fitness personnel qui rivalise avec les standards de Nike Training Club, Freeletics ou Apple Fitness+. L'application gère un programme d'entraînement personnalisé sur 4 mois avec une interface utilisateur exceptionnelle.

## ✨ Fonctionnalités

### 🎯 Core Features
- **Dashboard intelligent** avec stats en temps réel et séance du jour
- **Base de données complète d'exercices** avec recherche avancée et filtres
- **Programme structuré sur 4 mois** avec progression hebdomadaire
- **Collections prédéfinies** (Méthode Anatoly, Mobilité, Sans équipement, etc.)
- **Système de favoris** et création de routines personnalisées
- **Interface responsive** optimisée mobile-first

### 🔍 Recherche Intelligente
- Recherche textuelle dans tous les exercices
- Filtres par muscle, catégorie, équipement, difficulté
- Collections thématiques (Anatoly, Mobilité, Cardio HIIT, etc.)
- Suggestions en temps réel et historique de recherche
- Remplacement d'exercices avec alternatives automatiques

### 📊 Suivi et Progression
- Stats personnelles (streak, objectifs, temps total)
- Système de niveaux et expérience gamifié
- Historique des performances par exercice
- Graphiques de progression (à venir)
- Photos avant/après (à venir)

## 🛠 Stack Technique

- **Frontend**: Next.js 14+ avec TypeScript
- **Styling**: Tailwind CSS avec palette de couleurs personnalisée
- **État global**: Zustand avec persistance localStorage
- **Animations**: Framer Motion (à intégrer)
- **Icons**: Lucide React
- **Charts**: Recharts (à intégrer)

## 🚀 Installation et Démarrage

```bash
# Cloner le repository
git clone [url-du-repo]
cd fitness-app

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
```

## 📋 Architecture

```
src/
├── app/                    # Pages Next.js App Router
│   ├── page.tsx           # Dashboard principal
│   ├── exercises/         # Page base d'exercices
│   ├── program/           # Pages du programme (à venir)
│   └── layout.tsx         # Layout principal
├── components/            # Composants React
│   ├── ui/               # Composants UI de base
│   ├── exercise/         # Composants liés aux exercices
│   ├── search/           # Composants de recherche
│   └── layout/           # Navigation et layout
├── lib/                   # Logique métier
│   ├── types/            # Types TypeScript
│   ├── store/            # Store Zustand
│   ├── utils/            # Fonctions utilitaires
│   └── data/             # Données de démonstration
└── hooks/                # Hooks personnalisés
```

## 📚 Structure de Données

### Exercise
```typescript
interface Exercise {
  id: string;
  name: string;
  description?: string;
  videoUrl: string;          // URL YouTube
  timestamp?: string;        // Timestamp YouTube (ex: "350s")
  source: ExerciseSource;    // 'programme-principal' | 'pdf-exercices' | 'anatoly'
  muscleGroups: {
    primary: MuscleGroup[];
    secondary: MuscleGroup[];
  };
  category: ExerciseCategory; // 'force' | 'mobilité' | 'cardio' | 'anatoly'
  tags: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  equipment: EquipmentType[];
  programData?: ExerciseProgramData; // Données du programme (sets, reps, etc.)
}
```

## 🎨 Design System

### Palette de Couleurs
```css
--primary: #5B21B6        /* Violet profond */
--secondary: #10B981      /* Vert succès */
--accent: #F59E0B         /* Orange énergie */
--background: #0F172A     /* Fond sombre */
--surface: #1E293B        /* Cartes */
--text-primary: #F8FAFC   /* Texte principal */
```

### Composants UI
- **Button**: 5 variantes (primary, secondary, outline, ghost, danger)
- **Card**: Support hover effects et glass morphism
- **Badge**: 8 variantes colorées pour les catégories
- **SearchBar**: Avec suggestions et filtres intelligents

## 📖 Intégration des Documents

L'application est conçue pour parser et intégrer 3 types de documents :

### 1. Programme Principal (Markdown)
```markdown
# Semaine 1
## Force Haut du Corps
**Pompes** - https://youtu.be/IODxDxX7oi4?t=30s - 3x8-12 - Sur genoux si besoin
**Dips** - https://youtu.be/0326dy_-CzM - 3x6-10
```

### 2. Liste d'Exercices (PDF/Texte)
```
Nom - Description - Muscles - URL
CARs Épaules - Rotations contrôlées - épaules,cou - https://youtu.be/...
```

### 3. Programme Anatoly (PDF/Texte)
```
Gainage Lent - Planche tempo 3-4 sec - https://youtu.be/...
```

### Fonctions de Parsing Disponibles
- `parseProgramMarkdown()` - Parse le programme principal
- `parseExerciseLibraryPDF()` - Parse la liste d'exercices  
- `parseAnatolyProgramPDF()` - Parse le programme Anatoly
- `mergeExercises()` - Fusionne et dédoublonne les exercices

## 🔄 Données Actuelles

L'application contient actuellement **10 exercices de démonstration** couvrant :
- **Force** : Pompes, Squats, Planche, Dips
- **Mobilité** : CARs Épaules, 90/90 Hip Stretch
- **Cardio** : Burpees, Mountain Climbers  
- **Anatoly** : Gainage Lent avec tempo spécial
- **Étirement** : Ischio-jambiers

### Collections Disponibles
- 💪 **Méthode Anatoly Complète** (1 exercice)
- 🤸‍♂️ **Mobilité Quotidienne** (2 exercices)
- 🏃‍♂️ **Sans Équipement** (7 exercices)
- 🔥 **Cardio HIIT** (2 exercices)
- 🧘‍♂️ **Récupération** (1 exercice)

## 🎯 Pour Ajouter Vos Données

1. **Remplacer les données de démo** dans `src/lib/data/mockData.ts`
2. **Parser vos documents** avec les fonctions dans `src/lib/utils/index.ts`
3. **Mettre à jour les collections** avec les vrais IDs d'exercices
4. **Configurer le programme** avec vos 16 semaines

### Exemple d'Intégration
```typescript
// Dans un composant ou hook
import { parseProgramMarkdown } from '@/lib/utils';

const handleFileUpload = (markdownContent: string) => {
  const exercises = parseProgramMarkdown(markdownContent);
  setExercises(exercises);
};
```

## 🚧 À Développer

### Phase 1 (MVP)
- [x] Architecture de base et composants UI
- [x] Système de recherche et filtres
- [x] Dashboard avec stats
- [x] Base d'exercices navigable
- [ ] Parser les vrais documents
- [ ] Page de programme avec navigation hebdomadaire

### Phase 2 (Enhanced)
- [ ] Timer intégré pour les séances
- [ ] Système de remplacement d'exercices
- [ ] Graphiques de progression avec Recharts
- [ ] Mode séance avec suivi en temps réel
- [ ] Collections personnalisées

### Phase 3 (Premium)
- [ ] PWA avec mode hors-ligne
- [ ] Export/Import de données
- [ ] Partage de routines
- [ ] Thèmes personnalisables
- [ ] Notifications

## 📱 Mobile-First

L'application est optimisée pour l'utilisation mobile avec :
- **Navigation bottom** sur mobile
- **Gestures** et interactions tactiles
- **Cards responsive** qui s'adaptent à la taille d'écran
- **Boutons flottants** pour les actions rapides

## 🎮 Fonctionnalités Gamifiées

- **Système de niveaux** avec barre d'expérience
- **Streaks** de jours consécutifs avec animation de flamme
- **Badges** de progression et achievements
- **Stats visuelles** style GitHub heatmap

## 🔧 Développement

### Scripts Disponibles
```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm run start        # Serveur de production
npm run lint         # Linting ESLint
```

### Variables d'Environnement
Aucune variable d'environnement requise pour le MVP. Tout fonctionne avec localStorage.

## 📄 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

**Ready to transform your fitness journey? Let's build something amazing! 🚀**
