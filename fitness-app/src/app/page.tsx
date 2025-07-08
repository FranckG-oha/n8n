'use client';

import React from 'react';
import { useInitializeData } from '@/hooks/useInitializeData';
import { 
  Calendar, 
  Flame, 
  Clock, 
  TrendingUp, 
  Target, 
  Play,
  Star,
  ArrowRight,
  Zap
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

// Données de démonstration (seront remplacées par les vraies données)
const mockStats = {
  currentStreak: 7,
  totalWorkouts: 42,
  weeklyGoal: 4,
  completedThisWeek: 3,
  totalMinutes: 1240,
  level: 12,
  experience: 780,
  nextLevelExp: 1000
};

const mockTodaySession = {
  name: "Force Haut du Corps",
  exercises: 8,
  estimatedDuration: 45,
  difficulty: 3,
  muscleGroups: ["pectoraux", "dos", "épaules"]
};

const mockQuickActions = [
  {
    title: "Mobilité Matinale",
    duration: "10 min",
    icon: "🤸‍♂️",
    exerciseCount: 6,
    color: "secondary"
  },
  {
    title: "Méthode Anatoly",
    duration: "25 min", 
    icon: "💪",
    exerciseCount: 12,
    color: "primary"
  },
  {
    title: "Sans Équipement",
    duration: "20 min",
    icon: "🏃‍♂️", 
    exerciseCount: 10,
    color: "accent"
  }
];

const mockRecentExercises = [
  { name: "Pompes", lastPerformed: "Hier", progress: "+2 reps" },
  { name: "Squats", lastPerformed: "Il y a 2 jours", progress: "+5 reps" },
  { name: "Planche", lastPerformed: "Il y a 3 jours", progress: "+15s" }
];

export default function Dashboard() {
  const { isInitialized } = useInitializeData();

  if (!isInitialized) {
    return (
      <div className="container-app py-8">
        <div className="text-center">
          <div className="loader mx-auto mb-4"></div>
          <p className="text-text-secondary">Chargement de vos données...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-app py-8 space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="text-responsive-xl font-bold gradient-text">
          Bienvenue sur FitnessPro
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          Votre programme d'entraînement personnalisé sur 4 mois vous attend. 
          Continuez sur votre lancée ! 🔥
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Current Streak */}
        <Card variant="hover" className="text-center">
          <CardContent className="p-6">
            <div className="flex items-center justify-center mb-2">
              <Flame className="w-8 h-8 text-accent glow" />
            </div>
            <div className="text-2xl font-bold text-text-primary mb-1">
              {mockStats.currentStreak}
            </div>
            <div className="text-sm text-text-secondary">
              Jours d'affilée
            </div>
          </CardContent>
        </Card>

        {/* Weekly Progress */}
        <Card variant="hover" className="text-center">
          <CardContent className="p-6">
            <div className="flex items-center justify-center mb-2">
              <Target className="w-8 h-8 text-secondary" />
            </div>
            <div className="text-2xl font-bold text-text-primary mb-1">
              {mockStats.completedThisWeek}/{mockStats.weeklyGoal}
            </div>
            <div className="text-sm text-text-secondary">
              Cette semaine
            </div>
          </CardContent>
        </Card>

        {/* Total Workouts */}
        <Card variant="hover" className="text-center">
          <CardContent className="p-6">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text-primary mb-1">
              {mockStats.totalWorkouts}
            </div>
            <div className="text-sm text-text-secondary">
              Séances totales
            </div>
          </CardContent>
        </Card>

        {/* Total Time */}
        <Card variant="hover" className="text-center">
          <CardContent className="p-6">
            <div className="flex items-center justify-center mb-2">
              <Clock className="w-8 h-8 text-accent" />
            </div>
            <div className="text-2xl font-bold text-text-primary mb-1">
              {Math.floor(mockStats.totalMinutes / 60)}h
            </div>
            <div className="text-sm text-text-secondary">
              Temps total
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Today's Session */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Workout */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Séance du jour</span>
                </CardTitle>
                <Badge variant="accent">Aujourd'hui</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">
                      {mockTodaySession.name}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span className="flex items-center space-x-1">
                        <Zap className="w-4 h-4" />
                        <span>{mockTodaySession.exercises} exercices</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>~{mockTodaySession.estimatedDuration} min</span>
                      </span>
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < mockTodaySession.difficulty 
                                ? 'text-accent fill-accent' 
                                : 'text-surface-light'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {mockTodaySession.muscleGroups.map((muscle) => (
                    <Badge key={muscle} variant="secondary" size="sm">
                      {muscle}
                    </Badge>
                  ))}
                </div>

                <Button className="w-full" size="lg">
                  <Play className="w-5 h-5 mr-2" />
                  Commencer la séance
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Collections Rapides</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-3 gap-4">
                {mockQuickActions.map((action, index) => (
                  <Card key={index} variant="hover" padding="sm" className="cursor-pointer">
                    <div className="text-center space-y-3">
                      <div className="text-2xl">{action.icon}</div>
                      <div>
                        <h4 className="font-medium text-text-primary">{action.title}</h4>
                        <p className="text-sm text-text-secondary">{action.exerciseCount} exercices</p>
                      </div>
                      <Badge variant={action.color as any} size="sm">
                        {action.duration}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Progress & Quick Stats */}
        <div className="space-y-6">
          {/* Level Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Niveau {mockStats.level}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Expérience</span>
                  <span className="text-text-primary">
                    {mockStats.experience}/{mockStats.nextLevelExp}
                  </span>
                </div>
                <div className="w-full bg-surface-light rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-1000"
                    style={{ 
                      width: `${(mockStats.experience / mockStats.nextLevelExp) * 100}%` 
                    }}
                  />
                </div>
                <p className="text-xs text-text-secondary">
                  {mockStats.nextLevelExp - mockStats.experience} XP pour le niveau suivant
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Recent Exercises */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Exercices Récents</CardTitle>
                <Button variant="ghost" size="sm">
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockRecentExercises.map((exercise, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-surface-light/30 transition-colors">
                    <div>
                      <div className="font-medium text-text-primary">{exercise.name}</div>
                      <div className="text-xs text-text-secondary">{exercise.lastPerformed}</div>
                    </div>
                    <Badge variant="success" size="sm">
                      {exercise.progress}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Navigation */}
          <Card>
            <CardHeader>
              <CardTitle>Navigation Rapide</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Voir le programme complet
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Analyser les progrès
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Target className="w-4 h-4 mr-2" />
                  Explorer les exercices
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <Card variant="glass" className="text-center">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold gradient-text mb-4">
            Prêt à vous entraîner ?
          </h2>
          <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
            Votre programme personnalisé sur 4 mois vous attend. 
            Chaque séance vous rapproche de vos objectifs de fitness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              <Play className="w-5 h-5 mr-2" />
              Commencer maintenant
            </Button>
            <Button variant="outline" size="lg">
              <Calendar className="w-5 h-5 mr-2" />
              Planifier plus tard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
