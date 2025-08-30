'use client'

import { useEffect } from 'react'
import { AppLayout } from '@/components/layout/app-layout'
import { Header } from '@/components/layout/header'
import { FinancialSummary } from '@/components/dashboard/financial-summary'
import { CashFlowChart } from '@/components/dashboard/cash-flow-chart'
import { ExpenseBreakdown } from '@/components/dashboard/expense-breakdown'
import { UpcomingBills } from '@/components/dashboard/upcoming-bills'
import { SavingsProgress } from '@/components/dashboard/savings-progress'
import { useAccountStore } from '@/stores/useAccountStore'
import { useTransactionStore } from '@/stores/useTransactionStore'

export default function DashboardPage() {
  const { fetchAccounts } = useAccountStore()
  const { fetchTransactions } = useTransactionStore()

  useEffect(() => {
    fetchAccounts()
    fetchTransactions()
  }, [fetchAccounts, fetchTransactions])

  return (
    <AppLayout>
      <Header 
        title="Tableau de bord" 
        subtitle="Vue d'ensemble de vos finances"
      />
      
      <div className="p-4 space-y-6">
        <FinancialSummary />
        
        <div className="grid gap-6 lg:grid-cols-2">
          <CashFlowChart />
          <ExpenseBreakdown />
        </div>
        
        <div className="grid gap-6 lg:grid-cols-2">
          <UpcomingBills />
          <SavingsProgress />
        </div>
      </div>
    </AppLayout>
  )
}