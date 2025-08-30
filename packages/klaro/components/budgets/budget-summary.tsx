'use client'

import { Card, CardContent } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { TrendingUp, TrendingDown, Target } from 'lucide-react'

// Données mock pour le résumé des budgets
const mockBudgetSummary = {
  totalBudget: 2500,
  totalSpent: 1800,
  remaining: 700,
  onTrack: 8,
  overBudget: 2,
}

export function BudgetSummary() {
  const { totalBudget, totalSpent, remaining, onTrack, overBudget } = mockBudgetSummary
  const spentPercentage = (totalSpent / totalBudget) * 100

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Budget Total
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(totalBudget)}
              </p>
            </div>
            <div className="rounded-full bg-primary-100 p-3 dark:bg-primary-900">
              <Target className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Dépensé
              </p>
              <p className="text-2xl font-bold text-error-600">
                {formatCurrency(totalSpent)}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {spentPercentage.toFixed(0)}% du budget
              </p>
            </div>
            <div className="rounded-full bg-error-100 p-3 dark:bg-error-900">
              <TrendingDown className="h-6 w-6 text-error-600 dark:text-error-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Restant
              </p>
              <p className="text-2xl font-bold text-success-600">
                {formatCurrency(remaining)}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {onTrack} budgets en cours
              </p>
            </div>
            <div className="rounded-full bg-success-100 p-3 dark:bg-success-900">
              <TrendingUp className="h-6 w-6 text-success-600 dark:text-success-400" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}