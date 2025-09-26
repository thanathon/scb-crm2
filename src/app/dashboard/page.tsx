'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Icon } from '@/components/ui/Icon'

// Dashboard Components
import DashboardHeader from './components/DashboardHeader'
import DashboardSidebar from './components/DashboardSidebar'
import MetricsGrid from './components/MetricsGrid'
import ChartsSection from './components/ChartsSection'
import ActivityAlerts from './components/ActivityAlerts'
import LeadAssignmentTable from './components/LeadAssignmentTable'
import CampaignCards from './components/CampaignCards'
import RecentActivities from './components/RecentActivities'
import QuickActions from './components/QuickActions'
import TopPerformers from './components/TopPerformers'
import ChatAssistant from './components/ChatAssistant'

// Hooks and Services
import { useDashboardData } from './hooks/useDashboardData'

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth()
  const router = useRouter()
  const { data, loading: dataLoading, error, refreshData } = useDashboardData()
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
  if (authLoading || dataLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 max-w-sm mx-4 text-center shadow-lg">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Icon name="spinner" className="text-white" size="xl" spin />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Loading Dashboard...</h3>
          <p className="text-gray-600 text-sm">Please wait while we load your data</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 max-w-md mx-4 text-center shadow-lg">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="exclamation-triangle" className="text-red-600" size="xl" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Dashboard</h3>
          <p className="text-gray-600 text-sm mb-4">{error}</p>
          <button
            onClick={refreshData}
            className="px-6 py-2 bg-purple-600 text-white rounded-2xl hover:bg-purple-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  // Don't render dashboard if user is not authenticated or data is not loaded
  if (!user || !data) {
    return null
  }

  return (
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
          monthlyTarget={data.monthlyTarget}
        />

        {/* Main Content */}
        <main className="flex-1 p-6 space-y-6 lg:ml-0">
          {/* Performance Metrics */}
          <MetricsGrid metrics={data.metrics} />

          {/* Charts Section */}
          <ChartsSection charts={data.charts} />

          {/* Activity Alerts */}
          <ActivityAlerts alerts={data.alerts} />

          {/* Lead Assignment Table */}
          <LeadAssignmentTable
            leads={data.recentLeads}
            leadStatusData={data.charts.leadStatusDistribution.data}
          />

          {/* Campaign Cards */}
          <CampaignCards campaigns={data.campaigns} />

          {/* Recent Activities */}
          <RecentActivities activities={data.recentActivities} />

          {/* Quick Actions */}
          <QuickActions />

          {/* Top Performers */}
          <TopPerformers />
        </main>
      </div>

      {/* Chat Assistant */}
      <ChatAssistant />
    </div>
  )
}
