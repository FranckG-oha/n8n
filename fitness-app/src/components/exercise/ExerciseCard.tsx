'use client';

import React, { useState } from 'react';
import { Play, Heart, Plus, Star, Clock, Users, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';
import { Exercise } from '@/lib/types';

interface ExerciseCardProps {
  exercise: Exercise;
  onPlay?: (exercise: Exercise) => void;
  onFavorite?: (exerciseId: string) => void;
  onAddToRoutine?: (exerciseId: string) => void;
  onViewDetails?: (exerciseId: string) => void;
  isFavorited?: boolean;
  showVideoPreview?: boolean;
  compact?: boolean;
  className?: string;
}

export function ExerciseCard({
  exercise,
  onPlay,
  onFavorite,
  onAddToRoutine,
  onViewDetails,
  isFavorited = false,
  showVideoPreview = true,
  compact = false,
  className
}: ExerciseCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Extraire l'ID de la vidéo YouTube
  const getYouTubeThumbnail = (url: string) => {
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1];
    return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : null;
  };

  const thumbnailUrl = getYouTubeThumbnail(exercise.videoUrl);

  const getCategoryColor = (category: string): 'danger' | 'secondary' | 'accent' | 'primary' | 'info' | 'warning' | 'default' => {
    const colors: Record<string, 'danger' | 'secondary' | 'accent' | 'primary' | 'info' | 'warning'> = {
      'force': 'danger',
      'mobilité': 'secondary',
      'cardio': 'accent',
      'anatoly': 'primary',
      'étirement': 'info',
      'prévention': 'warning'
    };
    return colors[category] || 'default';
  };

  const getDifficultyStars = (difficulty: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={cn(
          'w-3 h-3',
          i < difficulty 
            ? 'text-accent fill-accent' 
            : 'text-surface-light'
        )}
      />
    ));
  };

  if (compact) {
    return (
      <Card 
        variant="hover" 
        padding="sm"
        className={cn('cursor-pointer', className)}
        onClick={() => onViewDetails?.(exercise.id)}
      >
        <div className="flex items-center space-x-3">
          {/* Thumbnail compact */}
          <div className="relative w-16 h-16 flex-shrink-0">
            {thumbnailUrl && (
              <img
                src={thumbnailUrl}
                alt={exercise.name}
                className="w-full h-full object-cover rounded-lg"
                onLoad={() => setImageLoaded(true)}
              />
            )}
            <div className="absolute inset-0 bg-black/30 rounded-lg flex items-center justify-center">
              <Play className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Informations compactes */}
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-text-primary truncate">{exercise.name}</h4>
            <div className="flex items-center space-x-2 mt-1">
              <Badge variant={getCategoryColor(exercise.category)} size="sm">
                {exercise.category}
              </Badge>
              <div className="flex items-center space-x-1">
                {getDifficultyStars(exercise.difficulty)}
              </div>
            </div>
          </div>

          {/* Actions compactes */}
          <div className="flex items-center space-x-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFavorite?.(exercise.id);
              }}
              className="p-1 rounded-full hover:bg-surface-light/50 transition-colors"
            >
              <Heart className={cn(
                'w-4 h-4',
                isFavorited ? 'text-red-500 fill-red-500' : 'text-text-muted'
              )} />
            </button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card 
      variant="hover"
      padding="none"
      className={cn('overflow-hidden group cursor-pointer', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails?.(exercise.id)}
    >
      {/* Video Thumbnail */}
      <div className="relative aspect-video bg-surface-light">
        {thumbnailUrl && showVideoPreview && (
          <>
            <img
              src={thumbnailUrl}
              alt={exercise.name}
              className={cn(
                'w-full h-full object-cover transition-opacity duration-300',
                imageLoaded ? 'opacity-100' : 'opacity-0'
              )}
              onLoad={() => setImageLoaded(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPlay?.(exercise);
              }}
              className={cn(
                'absolute inset-0 flex items-center justify-center transition-all duration-300',
                'bg-black/20 group-hover:bg-black/40'
              )}
            >
              <div className={cn(
                'bg-white/90 rounded-full p-3 transition-all duration-300',
                'group-hover:bg-white group-hover:scale-110'
              )}>
                <Play className="w-6 h-6 text-gray-900 ml-1" />
              </div>
            </button>

            {/* Timestamp badge */}
            {exercise.timestamp && (
              <div className="absolute top-3 right-3">
                <Badge variant="default" className="bg-black/60 text-white border-none">
                  <Clock className="w-3 h-3 mr-1" />
                  {exercise.timestamp}
                </Badge>
              </div>
            )}

            {/* Source badge */}
            <div className="absolute top-3 left-3">
              <Badge 
                variant={exercise.source === 'programme-principal' ? 'primary' : 
                        exercise.source === 'anatoly' ? 'accent' : 'secondary'} 
                size="sm"
              >
                {exercise.source === 'programme-principal' ? 'Programme' :
                 exercise.source === 'anatoly' ? 'Anatoly' : 'Bibliothèque'}
              </Badge>
            </div>
          </>
        )}

        {/* Favorite Heart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavorite?.(exercise.id);
          }}
          className={cn(
            'absolute bottom-3 right-3 p-2 rounded-full transition-all duration-300',
            'bg-black/40 hover:bg-black/60 backdrop-blur-sm',
            isHovered ? 'opacity-100 scale-100' : 'opacity-70 scale-90'
          )}
        >
          <Heart className={cn(
            'w-4 h-4 transition-colors',
            isFavorited ? 'text-red-500 fill-red-500' : 'text-white'
          )} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title and Description */}
        <div className="mb-3">
          <h3 className="font-semibold text-text-primary mb-1 line-clamp-2">
            {exercise.name}
          </h3>
          {exercise.description && (
            <p className="text-sm text-text-secondary line-clamp-2">
              {exercise.description}
            </p>
          )}
        </div>

        {/* Category and Difficulty */}
        <div className="flex items-center justify-between mb-3">
          <Badge variant={getCategoryColor(exercise.category)}>
            {exercise.category}
          </Badge>
          
          <div className="flex items-center space-x-1">
            {getDifficultyStars(exercise.difficulty)}
          </div>
        </div>

        {/* Muscle Groups */}
        <div className="mb-3">
          <div className="flex flex-wrap gap-1">
            {exercise.muscleGroups.primary.slice(0, 2).map((muscle) => (
              <Badge key={muscle} variant="secondary" size="sm">
                {muscle}
              </Badge>
            ))}
            {exercise.muscleGroups.primary.length > 2 && (
              <Badge variant="default" size="sm">
                +{exercise.muscleGroups.primary.length - 2}
              </Badge>
            )}
          </div>
        </div>

        {/* Equipment */}
        <div className="mb-4">
          <div className="flex items-center text-xs text-text-muted">
            <Zap className="w-3 h-3 mr-1" />
            {exercise.equipment.join(', ')}
          </div>
        </div>

        {/* Program Data */}
        {exercise.programData && (
          <div className="mb-4 p-2 bg-surface-light/30 rounded-lg text-xs">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">
                {exercise.programData.sets} × {exercise.programData.reps}
              </span>
              <span className="text-text-secondary">
                {exercise.programData.rest}s repos
              </span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={(e) => {
              e.stopPropagation();
              onPlay?.(exercise);
            }}
          >
            <Play className="w-4 h-4 mr-2" />
            Voir
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onAddToRoutine?.(exercise.id);
            }}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}