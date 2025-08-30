'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDateShort } from '@/lib/utils'
import { Calendar, Plus } from 'lucide-react'

// Données mock pour les factures à venir
const mockBills = [
  {
    id: '1',
    name: 'Électricité',
    amount: 85.50,
    dueDate: new Date('2024-01-25'),
    isPaid: false,
  },
  {
    id: '2',
    name: 'Internet',
    amount: 29.99,
    dueDate: new Date('2024-01-28'),
    isPaid: false,
  },
  {
    id: '3',
    name: 'Assurance Auto',
    amount: 45.00,
    dueDate: new Date('2024-02-01'),
    isPaid: false,
  },
]

export function UpcomingBills() {
  const upcomingBills = mockBills.filter(bill => !bill.isPaid)
  const totalUpcoming = upcomingBills.reduce((sum, bill) => sum + bill.amount, 0)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>Factures à Venir</CardTitle>
        <Button variant="ghost" size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Total à payer
            </span>
            <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {formatCurrency(totalUpcoming)}
            </span>
          </div>
          
          <div className="space-y-3">
            {upcomingBills.map((bill) => {
              const daysUntilDue = Math.ceil(
                (bill.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
              )
              
              return (
                <div
                  key={bill.id}
                  className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-700"
                >
                  <div className="flex items-center space-x-3">
                    <div className="rounded-full bg-warning-100 p-2 dark:bg-warning-900">
                      <Calendar className="h-4 w-4 text-warning-600 dark:text-warning-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {bill.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDateShort(bill.dueDate)} • {daysUntilDue} jour{daysUntilDue > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {formatCurrency(bill.amount)}
                    </p>
                    {daysUntilDue <= 3 && (
                      <p className="text-xs text-error-600 dark:text-error-400">
                        Urgent
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
          
          {upcomingBills.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Aucune facture à venir</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}