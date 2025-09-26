'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Icon } from '@/components/ui/Icon'
import { CampaignProvider } from '@/contexts/CampaignContext'
import { CampaignLayout } from '@/components/campaigns/CampaignLayout'

// Import dashboard components for consistent layout
import DashboardHeader from '../dashboard/components/DashboardHeader'
import DashboardSidebar from '../dashboard/components/DashboardSidebar'

// Mock monthly target data for sidebar
const mockMonthlyTarget = {
  current: 2500000,
  target: 3000000,
  percentage: 83
}

export default function CampaignsPage() {
  const { user, isLoading: authLoading } = useAuth()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Redirect to login if user is not authenticated after loading
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [user, authLoading, router])

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
  }

  // Loading state
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 max-w-sm mx-4 text-center shadow-lg">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Icon name="spinner" className="text-white" size="xl" spin />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Loading...</h3>
          <p className="text-gray-600 text-sm">Please wait while we load your data</p>
        </div>
      </div>
    )
  }

  // Don't render if user is not authenticated
  if (!user) {
    return null
  }

  return (
    <CampaignProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <DashboardHeader
          onToggleSidebar={handleToggleSidebar}
          sidebarOpen={sidebarOpen}
        />

        <div className="flex">
          {/* Sidebar */}
          <DashboardSidebar
            isOpen={sidebarOpen}
            onClose={handleCloseSidebar}
            monthlyTarget={mockMonthlyTarget}
          />

          {/* Main Content */}
          <main className="flex-1 lg:ml-0">
            <CampaignLayout />
          </main>
        </div>
      </div>
    </CampaignProvider>
  )
}
