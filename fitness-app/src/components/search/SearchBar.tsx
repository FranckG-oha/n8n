'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Filter } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/Badge';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  suggestions?: string[];
  onSuggestionClick?: (suggestion: string) => void;
  showFilters?: boolean;
  onFilterClick?: () => void;
  recentSearches?: string[];
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Rechercher exercices, muscles, objectifs...",
  suggestions = [],
  onSuggestionClick,
  showFilters = true,
  onFilterClick,
  recentSearches = [],
  className
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    setShowSuggestions(newValue.length > 0 || recentSearches.length > 0);
  };

  const handleInputFocus = () => {
    setIsFocused(true);
    setShowSuggestions(value.length > 0 || recentSearches.length > 0);
  };

  const handleSuggestionClick = (suggestion: string) => {
    onChange(suggestion);
    onSuggestionClick?.(suggestion);
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const clearSearch = () => {
    onChange('');
    inputRef.current?.focus();
  };

  const filteredSuggestions = suggestions.filter(s => 
    s.toLowerCase().includes(value.toLowerCase()) && s !== value
  );

  const displaySuggestions = value.length > 0 ? filteredSuggestions : recentSearches;

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      <div className={cn(
        'relative flex items-center transition-all duration-200',
        isFocused ? 'ring-2 ring-primary' : '',
        'bg-surface border border-surface-light/30 rounded-lg overflow-hidden'
      )}>
        <div className="flex items-center pl-4">
          <Search className="w-5 h-5 text-text-muted" />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          placeholder={placeholder}
          className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-text-primary placeholder-text-muted"
        />

        <div className="flex items-center pr-2 space-x-2">
          {value && (
            <button
              onClick={clearSearch}
              className="p-1 rounded-full hover:bg-surface-light/50 transition-colors"
            >
              <X className="w-4 h-4 text-text-muted" />
            </button>
          )}
          
          {showFilters && (
            <button
              onClick={onFilterClick}
              className="p-2 rounded-lg hover:bg-surface-light/50 transition-colors"
            >
              <Filter className="w-4 h-4 text-text-muted" />
            </button>
          )}
        </div>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && displaySuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-surface-light/30 rounded-lg shadow-xl z-50 max-h-64 overflow-y-auto">
          {value.length === 0 && recentSearches.length > 0 && (
            <div className="px-4 py-2 text-sm text-text-muted border-b border-surface-light/20">
              Recherches récentes
            </div>
          )}
          
          {displaySuggestions.map((suggestion, index) => (
            <button
              key={`${suggestion}-${index}`}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full text-left px-4 py-3 hover:bg-surface-light/30 transition-colors flex items-center justify-between group"
            >
              <span className="text-text-primary">{suggestion}</span>
              {value.length === 0 && (
                <Search className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Composant de filtres rapides en chips
interface QuickFiltersProps {
  filters: { label: string; value: string; active: boolean }[];
  onFilterToggle: (value: string) => void;
  className?: string;
}

export function QuickFilters({ filters, onFilterToggle, className }: QuickFiltersProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterToggle(filter.value)}
          className="transition-all duration-200"
        >
          <Badge 
            variant={filter.active ? 'primary' : 'default'}
            className={cn(
              'cursor-pointer hover:scale-105',
              filter.active ? 'ring-1 ring-primary' : 'hover:bg-surface-light/50'
            )}
          >
            {filter.label}
          </Badge>
        </button>
      ))}
    </div>
  );
}