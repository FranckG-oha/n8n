'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatRelativeDate } from '@/lib/utils'
import { Link, Plus, RefreshCw, AlertCircle } from 'lucide-react'
import { useState } from 'react'

// Données mock pour les connexions bancaires
const mockBankConnections = [
  {
    id: '1',
    bankName: 'Crédit Agricole',
    accountId: '****1234',
    isActive: true,
    lastSyncAt: new Date('2024-01-15T10:30:00'),
    syncError: null,
  },
  {
    id: '2',
    bankName: 'BNP Paribas',
    accountId: '****5678',
    isActive: false,
    lastSyncAt: new Date('2024-01-10T14:20:00'),
    syncError: 'Connexion expirée',
  },
]

export function BankConnections() {
  const [syncing, setSyncing] = useState<string | null>(null)

  const handleSync = async (connectionId: string) => {
    setSyncing(connectionId)
    try {
      // TODO: Implémenter la synchronisation réelle
      await new Promise(resolve => setTimeout(resolve, 2000))
    } catch (error) {
      console.error('Erreur de synchronisation:', error)
    } finally {
      setSyncing(null)
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>Connexions Bancaires</CardTitle>
        <Button variant="ghost" size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockBankConnections.map((connection) => (
          <div
            key={connection.id}
            className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                  {connection.bankName.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {connection.bankName}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {connection.accountId}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                      connection.isActive
                        ? 'bg-success-100 text-success-600 dark:bg-success-900 dark:text-success-400'
                        : 'bg-error-100 text-error-600 dark:bg-error-900 dark:text-error-400'
                    }`}
                  >
                    {connection.isActive ? 'Actif' : 'Inactif'}
                  </span>
                  {connection.lastSyncAt && (
                    <span className="text-xs text-gray-400">
                      Dernière sync: {formatRelativeDate(connection.lastSyncAt)}
                    </span>
                  )}
                </div>
                {connection.syncError && (
                  <div className="flex items-center space-x-1 mt-1">
                    <AlertCircle className="h-3 w-3 text-error-500" />
                    <span className="text-xs text-error-600 dark:text-error-400">
                      {connection.syncError}
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSync(connection.id)}
                disabled={syncing === connection.id}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${syncing === connection.id ? 'animate-spin' : ''}`} />
                {syncing === connection.id ? 'Sync...' : 'Synchroniser'}
              </Button>
              <Button variant="ghost" size="icon">
                <Link className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
        
        {mockBankConnections.length === 0 && (
          <div className="text-center py-8">
            <Link className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Aucune connexion bancaire configurée
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Connecter un compte
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}