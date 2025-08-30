'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { TransactionFilters as TransactionFiltersType } from '@/types'
import { Calendar, X } from 'lucide-react'

interface TransactionFiltersProps {
  filters: TransactionFiltersType
  onFiltersChange: (filters: TransactionFiltersType) => void
  onClose: () => void
}

export function TransactionFilters({ filters, onFiltersChange, onClose }: TransactionFiltersProps) {
  const [localFilters, setLocalFilters] = useState<TransactionFiltersType>(filters)

  const handleApply = () => {
    onFiltersChange(localFilters)
    onClose()
  }

  const handleClear = () => {
    const clearedFilters: TransactionFiltersType = {}
    setLocalFilters(clearedFilters)
    onFiltersChange(clearedFilters)
    onClose()
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>Filtres</CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Période */}
        <div className="space-y-2">
          <Label>Période</Label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="start-date" className="text-xs text-gray-500">
                Du
              </Label>
              <Input
                id="start-date"
                type="date"
                value={localFilters.dateRange?.start ? localFilters.dateRange.start.toISOString().split('T')[0] : ''}
                onChange={(e) => {
                  const startDate = e.target.value ? new Date(e.target.value) : undefined
                  setLocalFilters(prev => ({
                    ...prev,
                    dateRange: {
                      start: startDate || new Date(),
                      end: prev.dateRange?.end || new Date()
                    }
                  }))
                }}
              />
            </div>
            <div>
              <Label htmlFor="end-date" className="text-xs text-gray-500">
                Au
              </Label>
              <Input
                id="end-date"
                type="date"
                value={localFilters.dateRange?.end ? localFilters.dateRange.end.toISOString().split('T')[0] : ''}
                onChange={(e) => {
                  const endDate = e.target.value ? new Date(e.target.value) : undefined
                  setLocalFilters(prev => ({
                    ...prev,
                    dateRange: {
                      start: prev.dateRange?.start || new Date(),
                      end: endDate || new Date()
                    }
                  }))
                }}
              />
            </div>
          </div>
        </div>

        {/* Montant */}
        <div className="space-y-2">
          <Label>Montant</Label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="min-amount" className="text-xs text-gray-500">
                Min
              </Label>
              <Input
                id="min-amount"
                type="number"
                placeholder="0"
                value={localFilters.amountRange?.min || ''}
                onChange={(e) => {
                  const min = e.target.value ? parseFloat(e.target.value) : undefined
                  setLocalFilters(prev => ({
                    ...prev,
                    amountRange: {
                      min: min || 0,
                      max: prev.amountRange?.max || 10000
                    }
                  }))
                }}
              />
            </div>
            <div>
              <Label htmlFor="max-amount" className="text-xs text-gray-500">
                Max
              </Label>
              <Input
                id="max-amount"
                type="number"
                placeholder="10000"
                value={localFilters.amountRange?.max || ''}
                onChange={(e) => {
                  const max = e.target.value ? parseFloat(e.target.value) : undefined
                  setLocalFilters(prev => ({
                    ...prev,
                    amountRange: {
                      min: prev.amountRange?.min || 0,
                      max: max || 10000
                    }
                  }))
                }}
              />
            </div>
          </div>
        </div>

        {/* Catégories */}
        <div className="space-y-2">
          <Label>Catégories</Label>
          <div className="flex flex-wrap gap-2">
            {['Alimentation', 'Transport', 'Loisirs', 'Santé', 'Éducation'].map((category) => (
              <Button
                key={category}
                variant={localFilters.categories?.includes(category) ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  const currentCategories = localFilters.categories || []
                  const newCategories = currentCategories.includes(category)
                    ? currentCategories.filter(c => c !== category)
                    : [...currentCategories, category]
                  
                  setLocalFilters(prev => ({
                    ...prev,
                    categories: newCategories.length > 0 ? newCategories : undefined
                  }))
                }}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2 pt-4">
          <Button onClick={handleApply} className="flex-1">
            Appliquer
          </Button>
          <Button variant="outline" onClick={handleClear}>
            Effacer
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}