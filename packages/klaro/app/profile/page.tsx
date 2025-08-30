'use client'

import { AppLayout } from '@/components/layout/app-layout'
import { Header } from '@/components/layout/header'
import { ProfileInfo } from '@/components/profile/profile-info'
import { BankConnections } from '@/components/profile/bank-connections'
import { WorkspaceSettings } from '@/components/profile/workspace-settings'
import { AppSettings } from '@/components/profile/app-settings'
import { useAuthStore } from '@/stores/useAuthStore'

export default function ProfilePage() {
  const { user } = useAuthStore()

  return (
    <AppLayout>
      <Header 
        title="Profil" 
        subtitle={user?.name || 'Utilisateur'}
      />
      
      <div className="p-4 space-y-6">
        <ProfileInfo />
        <BankConnections />
        <WorkspaceSettings />
        <AppSettings />
      </div>
    </AppLayout>
  )
}