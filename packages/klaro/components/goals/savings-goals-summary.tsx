'use client'

import { Card, CardContent } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { PiggyBank, Target, TrendingUp } from 'lucide-react'

// Données mock pour le résumé des objectifs
const mockGoalsSummary = {
  totalTarget: 23000,
  totalSaved: 12900,
  totalRemaining: 10100,
  activeGoals: 3,
  completedGoals: 1,
}

export function SavingsGoalsSummary() {
  const { totalTarget, totalSaved, totalRemaining, activeGoals, completedGoals } = mockGoalsSummary
  const progressPercentage = (totalSaved / totalTarget) * 100

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Épargné
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(totalSaved)}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {progressPercentage.toFixed(0)}% de l'objectif total
              </p>
            </div>
            <div className="rounded-full bg-primary-100 p-3 dark:bg-primary-900">
              <PiggyBank className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Objectif Total
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(totalTarget)}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {formatCurrency(totalRemaining)} restant
              </p>
            </div>
            <div className="rounded-full bg-success-100 p-3 dark:bg-success-900">
              <Target className="h-6 w-6 text-success-600 dark:text-success-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Objectifs Actifs
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {activeGoals}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {completedGoals} terminé{completedGoals > 1 ? 's' : ''}
              </p>
            </div>
            <div className="rounded-full bg-warning-100 p-3 dark:bg-warning-900">
              <TrendingUp className="h-6 w-6 text-warning-600 dark:text-warning-400" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}