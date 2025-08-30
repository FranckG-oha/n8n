'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CreateBudgetData } from '@/types'
import { X } from 'lucide-react'

interface AddBudgetModalProps {
  isOpen: boolean
  onClose: () => void
}

const budgetCategories = [
  { id: '1', name: 'Alimentation', icon: '🛒', color: '#10b981' },
  { id: '2', name: 'Transport', icon: '🚗', color: '#3b82f6' },
  { id: '3', name: 'Loisirs', icon: '🎬', color: '#8b5cf6' },
  { id: '4', name: 'Santé', icon: '🏥', color: '#ef4444' },
  { id: '5', name: 'Vêtements', icon: '👕', color: '#f59e0b' },
  { id: '6', name: 'Éducation', icon: '📚', color: '#06b6d4' },
]

export function AddBudgetModal({ isOpen, onClose }: AddBudgetModalProps) {
  const [formData, setFormData] = useState<CreateBudgetData>({
    name: '',
    categoryId: '',
    amount: 0,
    period: 'monthly',
    startDate: new Date(),
    endDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0), // Fin du mois
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // TODO: Implémenter l'appel API pour créer le budget
      console.log('Création du budget:', formData)
      
      // Simulation d'un délai
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      onClose()
      setFormData({
        name: '',
        categoryId: '',
        amount: 0,
        period: 'monthly',
        startDate: new Date(),
        endDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
      })
    } catch (error) {
      console.error('Erreur lors de la création du budget:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>Nouveau Budget</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nom du budget */}
            <div className="space-y-2">
              <Label htmlFor="name">Nom du budget</Label>
              <Input
                id="name"
                placeholder="Ex: Budget Alimentation"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  name: e.target.value
                }))}
                required
              />
            </div>

            {/* Catégorie */}
            <div className="space-y-2">
              <Label>Catégorie</Label>
              <div className="grid grid-cols-2 gap-2">
                {budgetCategories.map((category) => (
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

            {/* Période */}
            <div className="space-y-2">
              <Label>Période</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant={formData.period === 'monthly' ? 'default' : 'outline'}
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    period: 'monthly'
                  }))}
                >
                  Mensuel
                </Button>
                <Button
                  type="button"
                  variant={formData.period === 'yearly' ? 'default' : 'outline'}
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    period: 'yearly'
                  }))}
                >
                  Annuel
                </Button>
              </div>
            </div>

            {/* Date de début */}
            <div className="space-y-2">
              <Label htmlFor="start-date">Date de début</Label>
              <Input
                id="start-date"
                type="date"
                value={formData.startDate.toISOString().split('T')[0]}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  startDate: new Date(e.target.value)
                }))}
                required
              />
            </div>

            {/* Date de fin */}
            <div className="space-y-2">
              <Label htmlFor="end-date">Date de fin</Label>
              <Input
                id="end-date"
                type="date"
                value={formData.endDate.toISOString().split('T')[0]}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  endDate: new Date(e.target.value)
                }))}
                required
              />
            </div>

            {/* Actions */}
            <div className="flex space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                Annuler
              </Button>
              <Button type="submit" disabled={isSubmitting} className="flex-1">
                {isSubmitting ? 'Création...' : 'Créer'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}