import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (email: string, password: string, name: string) => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          // TODO: Implémenter l'appel API réel
          // const response = await api.auth.login({ email, password })
          // set({ user: response.user, isAuthenticated: true })
          
          // Données mock pour le développement
          const mockUser: User = {
            id: '1',
            email,
            name: 'Utilisateur Test',
            createdAt: new Date(),
            updatedAt: new Date(),
          }
          set({ user: mockUser, isAuthenticated: true })
        } catch (error) {
          console.error('Erreur de connexion:', error)
          throw error
        } finally {
          set({ isLoading: false })
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      register: async (email: string, password: string, name: string) => {
        set({ isLoading: true })
        try {
          // TODO: Implémenter l'appel API réel
          // const response = await api.auth.register({ email, password, name })
          // set({ user: response.user, isAuthenticated: true })
          
          // Données mock pour le développement
          const mockUser: User = {
            id: '1',
            email,
            name,
            createdAt: new Date(),
            updatedAt: new Date(),
          }
          set({ user: mockUser, isAuthenticated: true })
        } catch (error) {
          console.error('Erreur d\'inscription:', error)
          throw error
        } finally {
          set({ isLoading: false })
        }
      },

      updateProfile: async (data: Partial<User>) => {
        const { user } = get()
        if (!user) return

        set({ isLoading: true })
        try {
          // TODO: Implémenter l'appel API réel
          // const response = await api.auth.updateProfile(data)
          // set({ user: response.user })
          
          // Mise à jour locale pour le développement
          const updatedUser = { ...user, ...data, updatedAt: new Date() }
          set({ user: updatedUser })
        } catch (error) {
          console.error('Erreur de mise à jour du profil:', error)
          throw error
        } finally {
          set({ isLoading: false })
        }
      },

      setUser: (user: User) => {
        set({ user, isAuthenticated: true })
      },
    }),
    {
      name: 'klaro-auth',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
)