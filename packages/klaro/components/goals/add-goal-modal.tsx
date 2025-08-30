'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CreateSavingsGoalData } from '@/types'
import { X } from 'lucide-react'

interface AddGoalModalProps {
  isOpen: boolean
  onClose: () => void
}

const goalCategories = [
  { value: 'emergency', label: 'Fonds d\'urgence', icon: '🛡️', color: '#10b981' },
  { value: 'vacation', label: 'Vacances', icon: '✈️', color: '#3b82f6' },
  { value: 'purchase', label: 'Achat', icon: '🛍️', color: '#8b5cf6' },
  { value: 'investment', label: 'Investissement', icon: '📈', color: '#f59e0b' },
  { value: 'education', label: 'Éducation', icon: '🎓', color: '#06b6d4' },
  { value: 'other', label: 'Autre', icon: '🎯', color: '#6b7280' },
]

const goalIcons = [
  '🛡️', '✈️', '🏠', '🚗', '🎓', '💍', '🏖️', '📱', '💻', '🎮',
  '🏃‍♂️', '🎨', '🎵', '📚', '🍽️', '👕', '🏥', '💰', '🎯', '⭐'
]

export function AddGoalModal({ isOpen, onClose }: AddGoalModalProps) {
  const [formData, setFormData] = useState<CreateSavingsGoalData>({
    name: '',
    description: '',
    targetAmount: 0,
    targetDate: undefined,
    category: 'other',
    icon: '🎯',
    color: '#6b7280',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // TODO: Implémenter l'appel API pour créer l'objectif
      console.log('Création de l\'objectif:', formData)
      
      // Simulation d'un délai
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      onClose()
      setFormData({
        name: '',
        description: '',
        targetAmount: 0,
        targetDate: undefined,
        category: 'other',
        icon: '🎯',
        color: '#6b7280',
      })
    } catch (error) {
      console.error('Erreur lors de la création de l\'objectif:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle>Nouvel Objectif d'Épargne</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nom de l'objectif */}
            <div className="space-y-2">
              <Label htmlFor="name">Nom de l'objectif</Label>
              <Input
                id="name"
                placeholder="Ex: Voyage au Japon"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  name: e.target.value
                }))}
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description (optionnel)</Label>
              <Input
                id="description"
                placeholder="Ex: Séjour de 2 semaines au Japon"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  description: e.target.value
                }))}
              />
            </div>

            {/* Montant cible */}
            <div className="space-y-2">
              <Label htmlFor="targetAmount">Montant cible</Label>
              <Input
                id="targetAmount"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.targetAmount || ''}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  targetAmount: parseFloat(e.target.value) || 0
                }))}
                required
              />
            </div>

            {/* Date cible */}
            <div className="space-y-2">
              <Label htmlFor="targetDate">Date cible (optionnel)</Label>
              <Input
                id="targetDate"
                type="date"
                value={formData.targetDate ? formData.targetDate.toISOString().split('T')[0] : ''}
                onChange={(e) => setFormData(prev => ({
                  ...prev,
                  targetDate: e.target.value ? new Date(e.target.value) : undefined
                }))}
              />
            </div>

            {/* Catégorie */}
            <div className="space-y-2">
              <Label>Catégorie</Label>
              <div className="grid grid-cols-2 gap-2">
                {goalCategories.map((category) => (
                  <Button
                    key={category.value}
                    type="button"
                    variant={formData.category === category.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      category: category.value as any,
                      icon: category.icon,
                      color: category.color
                    }))}
                    className="justify-start"
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Icône personnalisée */}
            <div className="space-y-2">
              <Label>Icône</Label>
              <div className="grid grid-cols-5 gap-2">
                {goalIcons.map((icon) => (
                  <Button
                    key={icon}
                    type="button"
                    variant={formData.icon === icon ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFormData(prev => ({
                      ...prev,
                      icon
                    }))}
                    className="text-lg"
                  >
                    {icon}
                  </Button>
                ))}
              </div>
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