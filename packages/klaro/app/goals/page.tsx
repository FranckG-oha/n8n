'use client'

import { AppLayout } from '@/components/layout/app-layout'
import { Header } from '@/components/layout/header'
import { SavingsGoalsList } from '@/components/goals/savings-goals-list'
import { SavingsGoalsSummary } from '@/components/goals/savings-goals-summary'
import { AddGoalModal } from '@/components/goals/add-goal-modal'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function GoalsPage() {
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <AppLayout>
      <Header 
        title="Objectifs d'Épargne" 
        subtitle="Atteignez vos objectifs financiers"
        actions={
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="h-5 w-5" />
          </Button>
        }
      />
      
      <div className="p-4 space-y-6">
        <SavingsGoalsSummary />
        <SavingsGoalsList />
      </div>

      <AddGoalModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </AppLayout>
  )
}