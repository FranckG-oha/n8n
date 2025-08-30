'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import { PiggyBank, Plus, Target } from 'lucide-react'

// Données mock pour les objectifs d'épargne
const mockSavingsGoals = [
  {
    id: '1',
    name: 'Fonds d\'urgence',
    targetAmount: 5000,
    currentAmount: 3200,
    targetDate: new Date('2024-06-01'),
    icon: '🛡️',
    color: '#10b981',
  },
  {
    id: '2',
    name: 'Voyage au Japon',
    targetAmount: 3000,
    currentAmount: 1200,
    targetDate: new Date('2024-12-01'),
    icon: '✈️',
    color: '#3b82f6',
  },
  {
    id: '3',
    name: 'Nouvelle voiture',
    targetAmount: 15000,
    currentAmount: 8500,
    targetDate: new Date('2025-03-01'),
    icon: '🚗',
    color: '#8b5cf6',
  },
]

export function SavingsProgress() {
  const savingsGoals = mockSavingsGoals

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100)
  }

  const getDaysRemaining = (targetDate: Date) => {
    const today = new Date()
    const diffTime = targetDate.getTime() - today.getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>Objectifs d'Épargne</CardTitle>
        <Button variant="ghost" size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {savingsGoals.map((goal) => {
            const progress = getProgressPercentage(goal.currentAmount, goal.targetAmount)
            const daysRemaining = getDaysRemaining(goal.targetDate)
            
            return (
              <div
                key={goal.id}
                className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{goal.icon}</div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {goal.name}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {daysRemaining > 0 ? `${daysRemaining} jours restants` : 'Objectif atteint'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {formatCurrency(goal.currentAmount)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      sur {formatCurrency(goal.targetAmount)}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2">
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
              </div>
            )
          })}
          
          {savingsGoals.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <PiggyBank className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Aucun objectif d'épargne</p>
              <Button variant="outline" size="sm" className="mt-2">
                <Target className="h-4 w-4 mr-2" />
                Créer un objectif
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}