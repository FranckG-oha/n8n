'use client'

import { Card, CardContent } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import { useState } from 'react'

// Données mock pour les budgets
const mockBudgets = [
  {
    id: '1',
    name: 'Alimentation',
    amount: 400,
    spent: 320,
    remaining: 80,
    period: 'monthly' as const,
    category: {
      id: '1',
      name: 'Alimentation',
      icon: '🛒',
      color: '#10b981',
      type: 'expense' as const,
    },
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
  },
  {
    id: '2',
    name: 'Transport',
    amount: 200,
    spent: 180,
    remaining: 20,
    period: 'monthly' as const,
    category: {
      id: '2',
      name: 'Transport',
      icon: '🚗',
      color: '#3b82f6',
      type: 'expense' as const,
    },
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
  },
  {
    id: '3',
    name: 'Loisirs',
    amount: 150,
    spent: 165,
    remaining: -15,
    period: 'monthly' as const,
    category: {
      id: '3',
      name: 'Loisirs',
      icon: '🎬',
      color: '#8b5cf6',
      type: 'expense' as const,
    },
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
  },
  {
    id: '4',
    name: 'Santé',
    amount: 100,
    spent: 45,
    remaining: 55,
    period: 'monthly' as const,
    category: {
      id: '4',
      name: 'Santé',
      icon: '🏥',
      color: '#ef4444',
      type: 'expense' as const,
    },
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
  },
]

export function BudgetList() {
  const [selectedBudget, setSelectedBudget] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      {mockBudgets.map((budget) => {
        const progressPercentage = (budget.spent / budget.amount) * 100
        const isOverBudget = budget.spent > budget.amount
        const isSelected = selectedBudget === budget.id

        return (
          <Card key={budget.id} className="cursor-pointer transition-all hover:shadow-medium">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div 
                  className="flex items-center space-x-3 flex-1"
                  onClick={() => setSelectedBudget(isSelected ? null : budget.id)}
                >
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                    style={{ backgroundColor: `${budget.category.color}20` }}
                  >
                    {budget.category.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {budget.name}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>{budget.category.name}</span>
                      <span>•</span>
                      <span>{budget.period === 'monthly' ? 'Mensuel' : 'Annuel'}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {formatCurrency(budget.spent)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      sur {formatCurrency(budget.amount)}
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
                  <span>{progressPercentage.toFixed(0)}% utilisé</span>
                  <span className={isOverBudget ? 'text-error-600' : 'text-success-600'}>
                    {isOverBudget ? 'Dépassé' : `${formatCurrency(budget.remaining)} restant`}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isOverBudget ? 'bg-error-500' : 'bg-primary-500'
                    }`}
                    style={{
                      width: `${Math.min(progressPercentage, 100)}%`,
                    }}
                  />
                </div>
              </div>
              
              {isSelected && (
                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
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
      
      {mockBudgets.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500 dark:text-gray-400">
              Aucun budget configuré
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}