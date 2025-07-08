'use client';

import React, { useState, useMemo } from 'react';
import { Filter, Grid, List, Heart, Plus } from 'lucide-react';
import { SearchBar, QuickFilters } from '@/components/search/SearchBar';
import { ExerciseCard } from '@/components/exercise/ExerciseCard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useFitnessStore } from '@/lib/store';
import { useInitializeData } from '@/hooks/useInitializeData';
import { searchSuggestions, defaultSearchHistory } from '@/lib/data/mockData';
import { SearchFilters } from '@/lib/types';

export default function ExercisesPage() {
  const { isInitialized } = useInitializeData();
  const { 
    exercises, 
    collections, 
    favorites, 
    addToFavorites, 
    removeFromFavorites,
    searchExercises 
  } = useFitnessStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [activeCollection, setActiveCollection] = useState<string | null>(null);

  // Recherche et filtrage des exercices
  const searchResults = useMemo(() => {
    if (!searchQuery && !activeCollection && Object.keys(filters).length === 0) {
      return exercises.map(exercise => ({
        exercise,
        relevanceScore: 1,
        matchedFields: []
      }));
    }

    let exercisesToSearch = exercises;
    
    // Filtrer par collection si une est sélectionnée
    if (activeCollection) {
      const collection = collections.find(c => c.id === activeCollection);
      if (collection) {
        exercisesToSearch = exercises.filter(ex => 
          collection.exerciseIds.includes(ex.id)
        );
      }
    }

    // Appliquer la recherche et les filtres
    if (searchQuery || Object.keys(filters).length > 0) {
      return searchExercises(searchQuery, filters).filter(result =>
        exercisesToSearch.some(ex => ex.id === result.exercise.id)
      );
    }

    return exercisesToSearch.map(exercise => ({
      exercise,
      relevanceScore: 1,
      matchedFields: []
    }));
  }, [searchQuery, filters, activeCollection, exercises, collections, searchExercises]);

  // Filtres rapides
  const quickFilters = [
    { label: 'Force', value: 'force', active: filters.category?.includes('force') || false },
    { label: 'Mobilité', value: 'mobilité', active: filters.category?.includes('mobilité') || false },
    { label: 'Cardio', value: 'cardio', active: filters.category?.includes('cardio') || false },
    { label: 'Anatoly', value: 'anatoly', active: filters.category?.includes('anatoly') || false },
    { label: 'Sans équipement', value: 'sans-equipment', active: filters.equipment?.includes('poids-du-corps') || false },
    { label: 'Débutant', value: 'debutant', active: filters.difficulty?.includes(1) || filters.difficulty?.includes(2) || false }
  ];

  const handleQuickFilterToggle = (value: string) => {
    const newFilters = { ...filters };

    switch (value) {
      case 'force':
      case 'mobilité':
      case 'cardio':
      case 'anatoly':
        const currentCategories = newFilters.category || [];
        if (currentCategories.includes(value as any)) {
          newFilters.category = currentCategories.filter(c => c !== value);
        } else {
          newFilters.category = [...currentCategories, value as any];
        }
        break;
      
      case 'sans-equipment':
        const currentEquipment = newFilters.equipment || [];
        if (currentEquipment.includes('poids-du-corps')) {
          newFilters.equipment = currentEquipment.filter(e => e !== 'poids-du-corps');
        } else {
          newFilters.equipment = [...currentEquipment, 'poids-du-corps'];
        }
        break;
      
      case 'debutant':
        const currentDifficulty = newFilters.difficulty || [];
        const beginnerLevels = [1, 2];
        const hasBeginnerFilters = beginnerLevels.some(level => currentDifficulty.includes(level));
        
        if (hasBeginnerFilters) {
          newFilters.difficulty = currentDifficulty.filter(d => !beginnerLevels.includes(d));
        } else {
          newFilters.difficulty = [...new Set([...currentDifficulty, ...beginnerLevels])];
        }
        break;
    }

    setFilters(newFilters);
  };

  const handleFavoriteToggle = (exerciseId: string) => {
    if (favorites.includes(exerciseId)) {
      removeFromFavorites(exerciseId);
    } else {
      addToFavorites(exerciseId);
    }
  };

  if (!isInitialized) {
    return (
      <div className="container-app py-8">
        <div className="text-center">
          <div className="loader mx-auto mb-4"></div>
          <p className="text-text-secondary">Chargement des exercices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-app py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-responsive-xl font-bold gradient-text">
          Base d'Exercices
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          Explorez notre collection complète de {exercises.length} exercices avec recherche intelligente et filtres avancés
        </p>
      </div>

      {/* Collections rapides */}
      <Card>
        <CardHeader>
          <CardTitle>Collections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button
              variant={activeCollection === null ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveCollection(null)}
            >
              Tous les exercices
            </Button>
            {collections.map((collection) => (
              <Button
                key={collection.id}
                variant={activeCollection === collection.id ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setActiveCollection(collection.id)}
                className="flex items-center space-x-2"
              >
                <span>{collection.icon}</span>
                <span>{collection.name}</span>
                <Badge variant="default" size="sm" className="ml-2">
                  {collection.exerciseIds.length}
                </Badge>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recherche et filtres */}
      <div className="space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          suggestions={searchSuggestions}
          recentSearches={defaultSearchHistory}
          onFilterClick={() => setShowFilters(!showFilters)}
        />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <QuickFilters
            filters={quickFilters}
            onFilterToggle={handleQuickFilterToggle}
          />

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>

            <div className="text-sm text-text-secondary">
              {searchResults.length} exercice{searchResults.length > 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </div>

      {/* Résultats */}
      <div className={
        viewMode === 'grid' 
          ? 'grid-responsive-exercises' 
          : 'space-y-4'
      }>
        {searchResults.map(({ exercise }) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            compact={viewMode === 'list'}
            isFavorited={favorites.includes(exercise.id)}
            onFavorite={handleFavoriteToggle}
            onPlay={(exercise) => {
              // Ouvrir la vidéo YouTube
              window.open(exercise.videoUrl, '_blank');
            }}
            onAddToRoutine={(exerciseId) => {
              // TODO: Implémenter l'ajout à une routine
              console.log('Add to routine:', exerciseId);
            }}
            onViewDetails={(exerciseId) => {
              // TODO: Ouvrir les détails de l'exercice
              console.log('View details:', exerciseId);
            }}
          />
        ))}
      </div>

      {/* Message si aucun résultat */}
      {searchResults.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="space-y-4">
              <div className="text-6xl">🔍</div>
              <h3 className="text-xl font-semibold text-text-primary">
                Aucun exercice trouvé
              </h3>
              <p className="text-text-secondary max-w-md mx-auto">
                Essayez de modifier vos critères de recherche ou de supprimer certains filtres
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setFilters({});
                  setActiveCollection(null);
                }}
              >
                Réinitialiser les filtres
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Actions rapides flottantes */}
      <div className="fixed bottom-24 lg:bottom-8 right-4 flex flex-col space-y-3">
        <Button className="rounded-full w-12 h-12 shadow-lg">
          <Heart className="w-5 h-5" />
        </Button>
        <Button variant="secondary" className="rounded-full w-12 h-12 shadow-lg">
          <Plus className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}