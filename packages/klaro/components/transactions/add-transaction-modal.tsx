'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useTransactionStore } from '@/stores/useTransactionStore'
import { useAccountStore } from '@/stores/useAccountStore'
import { CreateTransactionData } from '@/types'
import { X } from 'lucide-react'

interface AddTransactionModalProps {
  isOpen: boolean
  onClose: () => void
}

const transactionCategories = [
  { id: '1', name: 'Alimentation', icon: '🛒', color: '#10b981', type: 'expense' as const },
  { id: '2', name: 'Transport', icon: '🚗', color: '#3b82f6', type: 'expense' as const },
  { id: '3', name: 'Loisirs', icon: '🎬', color: '#8b5cf6', type: 'expense' as const },
  { id: '4', name: 'Santé', icon: '🏥', color: '#ef4444', type: 'expense' as const },
  { id: '5', name: 'Salaire', icon: '💰', color: '#059669', type: 'income' as const },
  { id: '6', name: 'Autres revenus', icon: '💵', color: '#059669', type: 'income' as const },
]

export function AddTransactionModal({ isOpen, onClose }: AddTransactionModalProps) {
  const [formData, setFormData] = useState<CreateTransactionData>({
    amount: 0,
    description: '',
    categoryId: '',
    accountId: '',
    date: new Date(),
    notes: '',
    tags: [],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { createTransaction } = useTransactionStore()
  const { accounts } = useAccountStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await createTransaction(formData)
      onClose()
      setFormData({
        amount: 0,
        description: '',
        categoryId: '',
        accountId: '',
        date: new Date(),
        notes: '',
        tags: [],
      })
    } catch (error) {
      console.error('Erreur lors de la création de la transaction:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>Nouvelle Transaction</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Montant */}
            <div className="space-y-2">
              <Label htmlFor="amount">Montant</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.amount || ''}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  amount: parseFloat(e.target.value) || 0
                }))}
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                placeholder="Ex: Courses Carrefour"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  description: e.target.value
                }))}
                required
              />
            </div>

            {/* Catégorie */}
            <div className="space-y-2">
              <Label>Catégorie</Label>
              <div className="grid grid-cols-2 gap-2">
                {transactionCategories.map((category) => (
                  <Button
                    key={category.id}
                    type="button"
                    variant={formData.categoryId === category.id ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      categoryId: category.id
                    }))}
                    className="justify-start"
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Compte */}
            <div className="space-y-2">
              <Label htmlFor="account">Compte</Label>
              <select
                id="account"
                className="flex h-12 w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                value={formData.accountId}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  accountId: e.target.value
                }))}
                required
              >
                <option value="">Sélectionner un compte</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name} - {account.balance.toFixed(2)}€
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date.toISOString().split('T')[0]}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  date: new Date(e.target.value)
                }))}
                required
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Notes (optionnel)</Label>
              <Input
                id="notes"
                placeholder="Ajouter une note..."
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  notes: e.target.value
                }))}
              />
            </div>

            {/* Actions */}
            <div className="flex space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                Annuler
              </Button>
              <Button type="submit" disabled={isSubmitting} className="flex-1">
                {isSubmitting ? 'Ajout...' : 'Ajouter'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}