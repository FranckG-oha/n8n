'use client'

import { useEffect, useState } from 'react'
import { AppLayout } from '@/components/layout/app-layout'
import { Header } from '@/components/layout/header'
import { TransactionList } from '@/components/transactions/transaction-list'
import { TransactionFilters } from '@/components/transactions/transaction-filters'
import { AddTransactionButton } from '@/components/transactions/add-transaction-button'
import { AddTransactionModal } from '@/components/transactions/add-transaction-modal'
import { useTransactionStore } from '@/stores/useTransactionStore'
import { useAccountStore } from '@/stores/useAccountStore'
import { Search, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  
  const { fetchTransactions, transactions, filters, setFilters } = useTransactionStore()
  const { fetchAccounts } = useAccountStore()

  useEffect(() => {
    fetchTransactions()
    fetchAccounts()
  }, [fetchTransactions, fetchAccounts])

  // Filtrer les transactions en fonction de la recherche
  const filteredTransactions = transactions.filter(transaction =>
    transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    transaction.category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    transaction.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <AppLayout>
      <Header 
        title="Transactions" 
        subtitle={`${transactions.length} transactions`}
        actions={
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-5 w-5" />
          </Button>
        }
      />
      
      <div className="p-4 space-y-4">
        {/* Barre de recherche */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Rechercher une transaction..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filtres */}
        {showFilters && (
          <TransactionFilters
            filters={filters}
            onFiltersChange={setFilters}
            onClose={() => setShowFilters(false)}
          />
        )}

        {/* Liste des transactions */}
        <TransactionList transactions={filteredTransactions} />

        {/* Bouton d'ajout flottant */}
        <AddTransactionButton onClick={() => setShowAddModal(true)} />
      </div>

      {/* Modal d'ajout de transaction */}
      <AddTransactionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </AppLayout>
  )
}