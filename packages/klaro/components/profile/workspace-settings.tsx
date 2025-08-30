'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getInitials } from '@/lib/utils'
import { Users, Plus, Settings, Crown } from 'lucide-react'

// Données mock pour les espaces de travail
const mockWorkspaces = [
  {
    id: '1',
    name: 'Espace Personnel',
    description: 'Mon espace de gestion financière personnelle',
    members: [
      { id: '1', name: 'Marie Dupont', email: 'marie@example.com', role: 'owner' },
    ],
    isOwner: true,
  },
  {
    id: '2',
    name: 'Budget Familial',
    description: 'Gestion des finances du foyer',
    members: [
      { id: '1', name: 'Marie Dupont', email: 'marie@example.com', role: 'owner' },
      { id: '2', name: 'Pierre Martin', email: 'pierre@example.com', role: 'member' },
    ],
    isOwner: true,
  },
  {
    id: '3',
    name: 'Colocation',
    description: 'Partage des dépenses de colocation',
    members: [
      { id: '3', name: 'Sophie Bernard', email: 'sophie@example.com', role: 'owner' },
      { id: '1', name: 'Marie Dupont', email: 'marie@example.com', role: 'member' },
      { id: '4', name: 'Lucas Petit', email: 'lucas@example.com', role: 'member' },
    ],
    isOwner: false,
  },
]

export function WorkspaceSettings() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>Espaces de Travail</CardTitle>
        <Button variant="ghost" size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockWorkspaces.map((workspace) => (
          <div
            key={workspace.id}
            className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {workspace.name}
                  </h4>
                  {workspace.isOwner && (
                    <Crown className="h-4 w-4 text-warning-500" />
                  )}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                  {workspace.description}
                </p>
                
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-400" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {workspace.members.length} membre{workspace.members.length > 1 ? 's' : ''}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-1 mt-2">
                  {workspace.members.slice(0, 3).map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center space-x-1 px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800"
                    >
                      <div className="w-4 h-4 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                        <span className="text-xs font-medium text-primary-600 dark:text-primary-400">
                          {getInitials(member.name)}
                        </span>
                      </div>
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {member.name}
                      </span>
                    </div>
                  ))}
                  {workspace.members.length > 3 && (
                    <div className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800">
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        +{workspace.members.length - 3}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Paramètres
                </Button>
              </div>
            </div>
          </div>
        ))}
        
        {mockWorkspaces.length === 0 && (
          <div className="text-center py-8">
            <Users className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Aucun espace de travail configuré
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Créer un espace
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}