'use client'

import { AppLayout } from '@/components/layout/app-layout'
import { Header } from '@/components/layout/header'
import { BudgetList } from '@/components/budgets/budget-list'
import { BudgetSummary } from '@/components/budgets/budget-summary'
import { AddBudgetButton } from '@/components/budgets/add-budget-button'
import { AddBudgetModal } from '@/components/budgets/add-budget-modal'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function BudgetsPage() {
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <AppLayout>
      <Header 
        title="Budgets" 
        subtitle="Suivi de vos budgets mensuels"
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
        <BudgetSummary />
        <BudgetList />
      </div>

      <AddBudgetModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </AppLayout>
  )
}