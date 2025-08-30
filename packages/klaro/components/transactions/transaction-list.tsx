'use client'

import { Transaction } from '@/types'
import { formatCurrency, formatRelativeDate } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import { useState } from 'react'

interface TransactionListProps {
  transactions: Transaction[]
}

export function TransactionList({ transactions }: TransactionListProps) {
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)

  const groupedTransactions = transactions.reduce((groups, transaction) => {
    const date = new Date(transaction.date).toDateString()
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(transaction)
    return groups
  }, {} as Record<string, Transaction[]>)

  const sortedDates = Object.keys(groupedTransactions).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  )

  return (
    <div className="space-y-4">
      {sortedDates.map((date) => (
        <div key={date}>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
            {formatRelativeDate(new Date(date))}
          </h3>
          <div className="space-y-2">
            {groupedTransactions[date].map((transaction) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
                isSelected={selectedTransaction === transaction.id}
                onSelect={() => setSelectedTransaction(
                  selectedTransaction === transaction.id ? null : transaction.id
                )}
              />
            ))}
          </div>
        </div>
      ))}
      
      {transactions.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500 dark:text-gray-400">
              Aucune transaction trouvée
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

interface TransactionItemProps {
  transaction: Transaction
  isSelected: boolean
  onSelect: () => void
}

function TransactionItem({ transaction, isSelected, onSelect }: TransactionItemProps) {
  const isIncome = transaction.amount > 0
  const amountColor = isIncome ? 'text-success-600' : 'text-error-600'

  return (
    <Card className="cursor-pointer transition-all hover:shadow-medium">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1" onClick={onSelect}>
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
              style={{ backgroundColor: `${transaction.category.color}20` }}
            >
              {transaction.category.icon}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                {transaction.description}
              </p>
              <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                <span>{transaction.category.name}</span>
                {transaction.account && (
                  <>
                    <span>•</span>
                    <span>{transaction.account.name}</span>
                  </>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="text-right">
              <p className={`text-sm font-semibold ${amountColor}`}>
                {isIncome ? '+' : ''}{formatCurrency(transaction.amount)}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {new Date(transaction.date).toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'short',
                })}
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
            
            {transaction.notes && (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {transaction.notes}
              </p>
            )}
            
            {transaction.tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {transaction.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}