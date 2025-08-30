import { create } from 'zustand'
import type { Account } from '@/types'

interface AccountState {
  accounts: Account[]
  isLoading: boolean
  selectedAccount: Account | null
  
  // Actions
  fetchAccounts: () => Promise<void>
  createAccount: (data: Omit<Account, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Account>
  updateAccount: (id: string, data: Partial<Account>) => Promise<void>
  deleteAccount: (id: string) => Promise<void>
  setSelectedAccount: (account: Account | null) => void
  syncAccount: (id: string) => Promise<void>
}

export const useAccountStore = create<AccountState>((set, get) => ({
  accounts: [],
  isLoading: false,
  selectedAccount: null,

  fetchAccounts: async () => {
    set({ isLoading: true })
    try {
      // TODO: Implémenter l'appel API réel
      // const response = await api.accounts.getAll()
      // set({ accounts: response.data })
      
      // Données mock pour le développement
      const mockAccounts: Account[] = [
        {
          id: '1',
          name: 'Compte Principal',
          type: 'checking',
          balance: 2500.00,
          currency: 'EUR',
          isShared: false,
          userId: '1',
          bankName: 'Crédit Agricole',
          lastSyncAt: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: 'Livret A',
          type: 'savings',
          balance: 5000.00,
          currency: 'EUR',
          isShared: false,
          userId: '1',
          bankName: 'Crédit Agricole',
          lastSyncAt: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          name: 'Compte Joint',
          type: 'checking',
          balance: 1200.00,
          currency: 'EUR',
          isShared: true,
          workspaceId: '1',
          userId: '1',
          bankName: 'BNP Paribas',
          lastSyncAt: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]
      
      set({ accounts: mockAccounts })
    } catch (error) {
      console.error('Erreur lors du chargement des comptes:', error)
    } finally {
      set({ isLoading: false })
    }
  },

  createAccount: async (data) => {
    set({ isLoading: true })
    try {
      // TODO: Implémenter l'appel API réel
      // const response = await api.accounts.create(data)
      // const newAccount = response.data
      
      // Création mock pour le développement
      const newAccount: Account = {
        id: Date.now().toString(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      
      set((state) => ({
        accounts: [...state.accounts, newAccount]
      }))
      
      return newAccount
    } catch (error) {
      console.error('Erreur lors de la création du compte:', error)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  updateAccount: async (id: string, data: Partial<Account>) => {
    set({ isLoading: true })
    try {
      // TODO: Implémenter l'appel API réel
      // await api.accounts.update(id, data)
      
      // Mise à jour locale pour le développement
      set((state) => ({
        accounts: state.accounts.map(account =>
          account.id === id
            ? { ...account, ...data, updatedAt: new Date() }
            : account
        )
      }))
    } catch (error) {
      console.error('Erreur lors de la mise à jour du compte:', error)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  deleteAccount: async (id: string) => {
    set({ isLoading: true })
    try {
      // TODO: Implémenter l'appel API réel
      // await api.accounts.delete(id)
      
      // Suppression locale pour le développement
      set((state) => ({
        accounts: state.accounts.filter(account => account.id !== id)
      }))
    } catch (error) {
      console.error('Erreur lors de la suppression du compte:', error)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  setSelectedAccount: (account: Account | null) => {
    set({ selectedAccount: account })
  },

  syncAccount: async (id: string) => {
    set({ isLoading: true })
    try {
      // TODO: Implémenter la synchronisation bancaire réelle
      // await api.accounts.sync(id)
      
      // Simulation de synchronisation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mise à jour du timestamp de synchronisation
      set((state) => ({
        accounts: state.accounts.map(account =>
          account.id === id
            ? { ...account, lastSyncAt: new Date(), updatedAt: new Date() }
            : account
        )
      }))
    } catch (error) {
      console.error('Erreur lors de la synchronisation du compte:', error)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },
}))