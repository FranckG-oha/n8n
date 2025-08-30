'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { useTransactionStore } from '@/stores/useTransactionStore'
import { formatCurrency } from '@/lib/utils'

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899']

export function ExpenseBreakdown() {
  const { transactions } = useTransactionStore()

  // Calculer la répartition des dépenses par catégorie
  const getExpenseBreakdown = () => {
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    
    const monthlyExpenses = transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date)
      return transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear &&
             transaction.amount < 0
    })

    const categoryTotals = new Map<string, { name: string; amount: number; color: string }>()

    monthlyExpenses.forEach(transaction => {
      const categoryName = transaction.category.name
      const amount = Math.abs(transaction.amount)
      
      if (categoryTotals.has(categoryName)) {
        const existing = categoryTotals.get(categoryName)!
        existing.amount += amount
      } else {
        categoryTotals.set(categoryName, {
          name: categoryName,
          amount,
          color: transaction.category.color || '#6b7280'
        })
      }
    })

    return Array.from(categoryTotals.values())
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 6) // Top 6 catégories
  }

  const data = getExpenseBreakdown()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Répartition des Dépenses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="amount"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => [formatCurrency(value), 'Montant']}
                labelStyle={{ color: '#374151' }}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        {data.length === 0 && (
          <div className="flex h-64 items-center justify-center text-gray-500">
            <p>Aucune dépense ce mois-ci</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}