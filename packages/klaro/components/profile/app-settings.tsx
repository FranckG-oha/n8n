'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bell, Shield, Download, HelpCircle, LogOut } from 'lucide-react'
import { useAuthStore } from '@/stores/useAuthStore'

export function AppSettings() {
  const { logout } = useAuthStore()

  const handleLogout = () => {
    logout()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Paramètres de l'Application</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <Button variant="ghost" className="w-full justify-start">
            <Bell className="h-4 w-4 mr-3" />
            Notifications
          </Button>
          
          <Button variant="ghost" className="w-full justify-start">
            <Shield className="h-4 w-4 mr-3" />
            Confidentialité et Sécurité
          </Button>
          
          <Button variant="ghost" className="w-full justify-start">
            <Download className="h-4 w-4 mr-3" />
            Exporter les Données
          </Button>
          
          <Button variant="ghost" className="w-full justify-start">
            <HelpCircle className="h-4 w-4 mr-3" />
            Aide et Support
          </Button>
          
          <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-error-600 hover:text-error-700 hover:bg-error-50 dark:hover:bg-error-900/20"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-3" />
              Se Déconnecter
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}