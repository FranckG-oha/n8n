# Klaro - Application de Gestion Financière Collaborative

Klaro est une application moderne de gestion financière collaborative qui transforme la gestion de budget d'une tâche manuelle fastidieuse en une expérience intuitive et automatisée.

## 🎯 Vision

Transformer la feuille de calcul "Annual Dashboard 2025" en une application mobile et web collaborative, intelligente et sans effort. L'objectif est de créer une expérience de gestion financière qui remplace la saisie manuelle par l'automatisation et offre des aperçus clairs pour aider les utilisateurs à maîtriser leurs finances ensemble.

## ✨ Fonctionnalités Principales

### 📊 Tableau de Bord Intelligent
- **Synthèse financière** : Vue d'ensemble complète avec solde total, revenus et dépenses du mois
- **Graphiques interactifs** : Cash flow sur 7 jours, répartition des dépenses par catégorie
- **Aperçu des factures** : Prochaines échéances avec alertes d'urgence
- **Suivi des objectifs** : Progression visuelle des objectifs d'épargne

### 💳 Gestion des Transactions
- **Flux intelligent** : Visualisation de tous les mouvements financiers
- **Ajout rapide** : Bouton flottant pour ajouter des transactions en un clic
- **Catégorisation automatique** : IA qui apprend des corrections utilisateur
- **Recherche et filtres** : Trouvez rapidement vos transactions

### 🎯 Suivi des Budgets
- **Budgets mensuels** : Définissez des limites par catégorie
- **Barres de progression** : Visualisation en temps réel de l'utilisation
- **Alertes intelligentes** : Notifications avant dépassement

### 🏆 Objectifs d'Épargne
- **Objectifs personnalisés** : Fonds d'urgence, vacances, achats importants
- **Progression visuelle** : Suivi motivant avec graphiques et pourcentages
- **Objectifs partagés** : Épargne collaborative pour des projets communs

### 👥 Collaboration
- **Espaces partagés** : Invitez famille, conjoint, colocataires
- **Comptes communs** : Gestion des finances partagées
- **Répartition des dépenses** : Split automatique des frais
- **Notifications d'activité** : Suivi des actions importantes

### 🔗 Automatisation
- **Synchronisation bancaire** : Connexion sécurisée avec les banques
- **Détection d'abonnements** : Identification automatique des paiements récurrents
- **Aperçus intelligents** : Analyses hebdomadaires personnalisées

## 🎨 Design

### Philosophie Apple-Inspired
- **Interface épurée** : Navigation simple et écrans aérés
- **Typographie claire** : Police San Francisco pour une excellente lisibilité
- **Palette apaisante** : Couleurs douces avec accents vifs pour les données
- **Modes clair/sombre** : Support natif des deux thèmes
- **Ergonomie optimisée** : Actions principales accessibles en minimum de clics

## 🏗️ Architecture Technique

### Stack Technologique
- **Frontend** : Next.js 14 avec App Router
- **Styling** : Tailwind CSS avec design system personnalisé
- **État** : Zustand pour la gestion d'état globale
- **Graphiques** : Recharts pour les visualisations
- **Icons** : Lucide React pour une cohérence visuelle
- **TypeScript** : Typage strict pour la robustesse

### Structure du Projet
```
packages/klaro/
├── app/                    # Pages Next.js (App Router)
│   ├── dashboard/         # Tableau de bord principal
│   ├── transactions/      # Gestion des transactions
│   ├── budgets/          # Suivi des budgets
│   ├── goals/            # Objectifs d'épargne
│   └── profile/          # Profil utilisateur
├── components/           # Composants réutilisables
│   ├── ui/              # Composants de base (Button, Card, etc.)
│   ├── dashboard/       # Composants du tableau de bord
│   ├── transactions/    # Composants des transactions
│   ├── budgets/         # Composants des budgets
│   ├── goals/           # Composants des objectifs
│   ├── profile/         # Composants du profil
│   ├── layout/          # Layout et navigation
│   └── navigation/      # Navigation principale
├── stores/              # Gestion d'état Zustand
├── types/               # Types TypeScript
├── lib/                 # Utilitaires
└── hooks/               # Hooks personnalisés
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+ 
- pnpm (recommandé)

### Installation
```bash
# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm dev
```

L'application sera accessible sur `http://localhost:3000`

### Scripts Disponibles
- `pnpm dev` : Serveur de développement
- `pnpm build` : Build de production
- `pnpm start` : Serveur de production
- `pnpm lint` : Linting du code
- `pnpm typecheck` : Vérification TypeScript

## 📱 Navigation

L'application est organisée autour de 5 onglets principaux :

1. **Synthèse** : Tableau de bord avec vue d'ensemble
2. **Transactions** : Liste et gestion des opérations
3. **Budgets** : Suivi des budgets mensuels
4. **Objectifs** : Objectifs d'épargne et progression
5. **Profil** : Compte utilisateur et paramètres

## 🔮 Roadmap

### Phase 1 - MVP (Actuelle)
- ✅ Interface de base et navigation
- ✅ Tableau de bord avec graphiques
- ✅ Gestion des transactions
- ✅ Suivi des budgets
- ✅ Objectifs d'épargne

### Phase 2 - Collaboration
- 🔄 Espaces partagés
- 🔄 Comptes communs
- 🔄 Répartition des dépenses
- 🔄 Notifications collaboratives

### Phase 3 - Automatisation
- 🔄 Synchronisation bancaire (Plaid)
- 🔄 IA de catégorisation
- 🔄 Détection d'abonnements
- 🔄 Aperçus intelligents

### Phase 4 - Mobile
- 🔄 Application React Native
- 🔄 Notifications push
- 🔄 Synchronisation offline
- 🔄 Biométrie (Face ID/Touch ID)

## 🤝 Contribution

Ce projet fait partie du monorepo n8n. Pour contribuer :

1. Fork le repository
2. Créer une branche feature
3. Commiter les changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence privée dans le cadre du monorepo n8n.

---

**Klaro** - Maîtrisez vos finances ensemble, simplement et intelligemment. 💰✨