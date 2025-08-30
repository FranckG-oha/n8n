'use client'

import { ReactNode } from 'react'
import { BottomNavigation } from '@/components/navigation/bottom-nav'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <main className="pb-16">
        {children}
      </main>
      <BottomNavigation />
    </div>
  )
}