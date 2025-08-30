'use client'

import { Card, CardContent } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { MoreHorizontal, Edit, Trash2, Plus } from 'lucide-react'
import { useState } from 'react'

// Données mock pour les objectifs d'épargne
const mockSavingsGoals = [
  {
    id: '1',
    name: 'Fonds d\'urgence',
    description: 'Épargne de sécurité pour les imprévus',
    targetAmount: 5000,
    currentAmount: 3200,
    targetDate: new Date('2024-06-01'),
    category: 'emergency' as const,
    icon: '🛡️',
    color: '#10b981',
    isShared: false,
    contributors: [],
  },
  {
    id: '2',
    name: 'Voyage au Japon',
    description: 'Séjour de 2 semaines au Japon',
    targetAmount: 3000,
    currentAmount: 1200,
    targetDate: new Date('2024-12-01'),
    category: 'vacation' as const,
    icon: '✈️',
    color: '#3b82f6',
    isShared: true,
    contributors: [
      { id: '1', userId: '1', amount: 800, user: { id: '1', name: 'Marie', email: 'marie@example.com' } },
      { id: '2', userId: '2', amount: 400, user: { id: '2', name: 'Pierre', email: 'pierre@example.com' } },
    ],
  },
  {
    id: '3',
    name: 'Nouvelle voiture',
    description: 'Achat d\'une voiture d\'occasion',
    targetAmount: 15000,
    currentAmount: 8500,
    targetDate: new Date('2025-03-01'),
    category: 'purchase' as const,
    icon: '🚗',
    color: '#8b5cf6',
    isShared: false,
    contributors: [],
  },
  {
    id: '4',
    name: 'Formation professionnelle',
    description: 'Certification en développement web',
    targetAmount: 2000,
    currentAmount: 2000,
    targetDate: new Date('2024-02-01'),
    category: 'education' as const,
    icon: '🎓',
    color: '#06b6d4',
    isShared: false,
    contributors: [],
  },
]

export function SavingsGoalsList() {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null)

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100)
  }

  const getDaysRemaining = (targetDate: Date) => {
    const today = new Date()
    const diffTime = targetDate.getTime() - today.getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const getMonthlyTarget = (current: number, target: number, targetDate: Date) => {
    const daysRemaining = getDaysRemaining(targetDate)
    const monthsRemaining = Math.max(daysRemaining / 30, 1)
    return (target - current) / monthsRemaining
  }

  return (
    <div className="space-y-4">
      {mockSavingsGoals.map((goal) => {
        const progress = getProgressPercentage(goal.currentAmount, goal.targetAmount)
        const daysRemaining = getDaysRemaining(goal.targetDate)
        const monthlyTarget = getMonthlyTarget(goal.currentAmount, goal.targetAmount, goal.targetDate)
        const isCompleted = goal.currentAmount >= goal.targetAmount
        const isSelected = selectedGoal === goal.id

        return (
          <Card key={goal.id} className="cursor-pointer transition-all hover:shadow-medium">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div 
                  className="flex items-center space-x-3 flex-1"
                  onClick={() => setSelectedGoal(isSelected ? null : goal.id)}
                >
                  <div className="text-3xl">{goal.icon}</div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {goal.name}
                      </p>
                      {goal.isShared && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-400">
                          Partagé
                        </span>
                      )}
                      {isCompleted && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-success-100 text-success-600 dark:bg-success-900 dark:text-success-400">
                          Terminé
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {goal.description}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>{daysRemaining > 0 ? `${daysRemaining} jours restants` : 'Objectif atteint'}</span>
                      {!isCompleted && (
                        <>
                          <span>•</span>
                          <span>{formatCurrency(monthlyTarget)}/mois</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {formatCurrency(goal.currentAmount)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      sur {formatCurrency(goal.targetAmount)}
                    </p>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation()
                      // TODO: Ouvrir menu d'actions
                    }}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              {/* Barre de progression */}
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>{progress.toFixed(0)}% complété</span>
                  <span>{formatCurrency(goal.targetAmount - goal.currentAmount)} restant</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${progress}%`,
                      backgroundColor: goal.color,
                    }}
                  />
                </div>
              </div>
              
              {/* Contributeurs pour les objectifs partagés */}
              {goal.isShared && goal.contributors.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Contributeurs :</p>
                  <div className="flex flex-wrap gap-1">
                    {goal.contributors.map((contributor) => (
                      <span
                        key={contributor.id}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                      >
                        {contributor.user.name}: {formatCurrency(contributor.amount)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {isSelected && (
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Ajouter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Modifier
                    </Button>
                    <Button variant="outline" size="sm" className="text-error-600 hover:text-error-700">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Supprimer
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
      
      {mockSavingsGoals.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500 dark:text-gray-400">
              Aucun objectif d'épargne configuré
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}