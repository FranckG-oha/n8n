'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Calendar, 
  Dumbbell, 
  TrendingUp, 
  User, 
  Menu, 
  X,
  Search,
  Heart
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/Button';

const navItems = [
  {
    name: 'Dashboard',
    href: '/',
    icon: Home,
    description: 'Vue d\'ensemble'
  },
  {
    name: 'Programme',
    href: '/program',
    icon: Calendar,
    description: 'Planning d\'entraînement'
  },
  {
    name: 'Exercices',
    href: '/exercises',
    icon: Dumbbell,
    description: 'Base de données complète'
  },
  {
    name: 'Progression',
    href: '/progress',
    icon: TrendingUp,
    description: 'Statistiques et graphiques'
  },
  {
    name: 'Profil',
    href: '/profile',
    icon: User,
    description: 'Paramètres utilisateur'
  }
];

export function Navigation() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex bg-surface border-b border-surface-light/20 sticky top-0 z-40 backdrop-blur-lg bg-surface/90">
        <div className="container-app">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl gradient-text">FitnessPro</span>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200',
                      'hover:bg-surface-light/50',
                      isActive 
                        ? 'bg-primary/20 text-primary border border-primary/30' 
                        : 'text-text-secondary hover:text-text-primary'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm">
                <Search className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="w-5 h-5" />
              </Button>
              <div className="w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-full"></div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden bg-surface border-b border-surface-light/20 sticky top-0 z-40 backdrop-blur-lg bg-surface/90">
        <div className="px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg gradient-text">FitnessPro</span>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMobileMenuOpen && (
            <div className="pb-4 border-t border-surface-light/20 mt-4">
              <div className="space-y-2 pt-4">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        'flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200',
                        isActive 
                          ? 'bg-primary/20 text-primary border border-primary/30' 
                          : 'text-text-secondary hover:text-text-primary hover:bg-surface-light/50'
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <div>
                        <div className="font-medium">{item.name}</div>
                        <div className="text-xs text-text-muted">{item.description}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Bottom Navigation (Mobile) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-surface-light/20 z-40">
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center justify-center space-y-1 transition-all duration-200',
                  isActive 
                    ? 'text-primary' 
                    : 'text-text-muted hover:text-text-secondary'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.name}</span>
                {isActive && (
                  <div className="w-4 h-0.5 bg-primary rounded-full"></div>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Bottom Padding */}
      <div className="lg:hidden h-16"></div>
    </>
  );
}