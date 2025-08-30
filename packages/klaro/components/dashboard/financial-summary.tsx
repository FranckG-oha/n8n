'use client'

import { Card, CardContent } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { useAccountStore } from '@/stores/useAccountStore'
import { useTransactionStore } from '@/stores/useTransactionStore'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'

export function FinancialSummary() {
  const { accounts } = useAccountStore()
  const { transactions } = useTransactionStore()

  // Calculer le solde total
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0)

  // Calculer les revenus et dépenses du mois
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  
  const monthlyTransactions = transactions.filter(transaction => {
    const transactionDate = new Date(transaction.date)
    return transactionDate.getMonth() === currentMonth && 
           transactionDate.getFullYear() === currentYear
  })

  const monthlyIncome = monthlyTransactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0)

  const monthlyExpenses = Math.abs(monthlyTransactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0))

  const netCashFlow = monthlyIncome - monthlyExpenses

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Solde Total
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {formatCurrency(totalBalance)}
              </p>
            </div>
            <div className="rounded-full bg-primary-100 p-3 dark:bg-primary-900">
              <Wallet className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Revenus du mois
              </p>
              <p className="text-2xl font-bold text-success-600">
                {formatCurrency(monthlyIncome)}
              </p>
            </div>
            <div className="rounded-full bg-success-100 p-3 dark:bg-success-900">
              <TrendingUp className="h-6 w-6 text-success-600 dark:text-success-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Dépenses du mois
              </p>
              <p className="text-2xl font-bold text-error-600">
                {formatCurrency(monthlyExpenses)}
              </p>
            </div>
            <div className="rounded-full bg-error-100 p-3 dark:bg-error-900">
              <TrendingDown className="h-6 w-6 text-error-600 dark:text-error-400" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}