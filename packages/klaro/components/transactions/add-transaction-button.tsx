'use client'

import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

interface AddTransactionButtonProps {
  onClick: () => void
}

export function AddTransactionButton({ onClick }: AddTransactionButtonProps) {
  return (
    <Button
      onClick={onClick}
      size="lg"
      className="fixed bottom-20 right-4 h-14 w-14 rounded-full shadow-strong z-40"
    >
      <Plus className="h-6 w-6" />
      <span className="sr-only">Ajouter une transaction</span>
    </Button>
  )
}