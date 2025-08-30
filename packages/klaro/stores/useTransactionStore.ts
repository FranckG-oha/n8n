import { create } from 'zustand'
import type { Transaction, CreateTransactionData, TransactionFilters } from '@/types'

interface TransactionState {
  transactions: Transaction[]
  isLoading: boolean
  filters: TransactionFilters
  selectedTransaction: Transaction | null
  
  // Actions
  fetchTransactions: (filters?: TransactionFilters) => Promise<void>
  createTransaction: (data: CreateTransactionData) => Promise<Transaction>
  updateTransaction: (id: string, data: Partial<Transaction>) => Promise<void>
  deleteTransaction: (id: string) => Promise<void>
  setFilters: (filters: TransactionFilters) => void
  setSelectedTransaction: (transaction: Transaction | null) => void
  clearFilters: () => void
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  isLoading: false,
  filters: {},
  selectedTransaction: null,

  fetchTransactions: async (filters?: TransactionFilters) => {
    set({ isLoading: true })
    try {
      // TODO: Implémenter l'appel API réel
      // const response = await api.transactions.getAll(filters)
      // set({ transactions: response.data })
      
      // Données mock pour le développement
      const mockTransactions: Transaction[] = [
        {
          id: '1',
          amount: -45.50,
          description: 'Courses Carrefour',
          category: {
            id: '1',
            name: 'Alimentation',
            icon: '🛒',
            color: '#10b981',
            type: 'expense',
          },
          date: new Date('2024-01-15'),
          accountId: '1',
          account: {
            id: '1',
            name: 'Compte Principal',
            type: 'checking',
            balance: 2500.00,
            currency: 'EUR',
            isShared: false,
            userId: '1',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          userId: '1',
          isRecurring: false,
          tags: ['courses', 'alimentation'],
          notes: 'Courses de la semaine',
          isSplit: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          amount: 3200.00,
          description: 'Salaire',
          category: {
            id: '2',
            name: 'Salaire',
            icon: '💰',
            color: '#059669',
            type: 'income',
          },
          date: new Date('2024-01-01'),
          accountId: '1',
          account: {
            id: '1',
            name: 'Compte Principal',
            type: 'checking',
            balance: 2500.00,
            currency: 'EUR',
            isShared: false,
            userId: '1',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          userId: '1',
          isRecurring: true,
          recurringPattern: {
            id: '1',
            frequency: 'monthly',
            interval: 1,
            dayOfMonth: 1,
            isActive: true,
          },
          tags: ['salaire', 'revenus'],
          isSplit: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          amount: -15.99,
          description: 'Netflix',
          category: {
            id: '3',
            name: 'Abonnements',
            icon: '📺',
            color: '#dc2626',
            type: 'expense',
          },
          date: new Date('2024-01-10'),
          accountId: '1',
          account: {
            id: '1',
            name: 'Compte Principal',
            type: 'checking',
            balance: 2500.00,
            currency: 'EUR',
            isShared: false,
            userId: '1',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          userId: '1',
          isRecurring: true,
          recurringPattern: {
            id: '2',
            frequency: 'monthly',
            interval: 1,
            dayOfMonth: 10,
            isActive: true,
          },
          tags: ['abonnement', 'divertissement'],
          isSplit: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]
      
      set({ transactions: mockTransactions })
    } catch (error) {
      console.error('Erreur lors du chargement des transactions:', error)
    } finally {
      set({ isLoading: false })
    }
  },

  createTransaction: async (data: CreateTransactionData) => {
    set({ isLoading: true })
    try {
      // TODO: Implémenter l'appel API réel
      // const response = await api.transactions.create(data)
      // const newTransaction = response.data
      
      // Création mock pour le développement
      const newTransaction: Transaction = {
        id: Date.now().toString(),
        amount: data.amount,
        description: data.description,
        category: {
          id: data.categoryId,
          name: 'Nouvelle catégorie',
          icon: '📝',
          color: '#6b7280',
          type: data.amount > 0 ? 'income' : 'expense',
        },
        date: data.date,
        accountId: data.accountId,
        account: {
          id: data.accountId,
          name: 'Compte',
          type: 'checking',
          balance: 0,
          currency: 'EUR',
          isShared: false,
          userId: '1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        userId: '1',
        isRecurring: data.isRecurring || false,
        recurringPattern: data.recurringPattern,
        tags: data.tags || [],
        notes: data.notes,
        isSplit: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      
      set((state) => ({
        transactions: [newTransaction, ...state.transactions]
      }))
      
      return newTransaction
    } catch (error) {
      console.error('Erreur lors de la création de la transaction:', error)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  updateTransaction: async (id: string, data: Partial<Transaction>) => {
    set({ isLoading: true })
    try {
      // TODO: Implémenter l'appel API réel
      // await api.transactions.update(id, data)
      
      // Mise à jour locale pour le développement
      set((state) => ({
        transactions: state.transactions.map(transaction =>
          transaction.id === id
            ? { ...transaction, ...data, updatedAt: new Date() }
            : transaction
        )
      }))
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la transaction:', error)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  deleteTransaction: async (id: string) => {
    set({ isLoading: true })
    try {
      // TODO: Implémenter l'appel API réel
      // await api.transactions.delete(id)
      
      // Suppression locale pour le développement
      set((state) => ({
        transactions: state.transactions.filter(transaction => transaction.id !== id)
      }))
    } catch (error) {
      console.error('Erreur lors de la suppression de la transaction:', error)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  setFilters: (filters: TransactionFilters) => {
    set({ filters })
  },

  setSelectedTransaction: (transaction: Transaction | null) => {
    set({ selectedTransaction: transaction })
  },

  clearFilters: () => {
    set({ filters: {} })
  },
}))