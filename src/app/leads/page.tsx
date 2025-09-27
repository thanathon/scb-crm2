/**
 * Lead Management Page
 * Main page for lead management with header, sidebar, and content sections
 */

'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useLeadManagement } from './hooks/useLeadManagement'
import LeadHeader from './components/LeadHeader'
import LeadSidebar from './components/LeadSidebar'
import LeadMetricsCards from './components/LeadMetricsCards'
import LeadFiltersSection from './components/LeadFiltersSection'
import BulkActionsBar from './components/BulkActionsBar'
import LeadListTable from './components/LeadListTable'
import LeadDetailModal from './components/LeadDetailModal'

export default function LeadsPage() {
  const { user } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null)
  const [showLeadDetail, setShowLeadDetail] = useState(false)

  // Use the lead management hook
  const {
    leads,
    loading,
    error,
    filters,
    selectedLeads,
    pagination,
    sortConfig,
    metrics,
    handleFiltersChange,
    handleSortChange,
    handlePageChange,
    handleLeadSelection,
    handleSelectAll,
    handleClearSelection,
    handleBulkAction,
    handleRefresh,
    hasSelection,
    selectedCount,
    totalCount
  } = useLeadManagement()

  // Handle lead detail view
  const handleViewLead = (leadId: string) => {
    setSelectedLeadId(leadId)
    setShowLeadDetail(true)
  }

  const handleCloseLeadDetail = () => {
    setShowLeadDetail(false)
    setSelectedLeadId(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <LeadHeader 
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
        onRefresh={handleRefresh}
      />

      <div className="flex">
        {/* Sidebar */}
        <LeadSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          metrics={metrics}
        />

        {/* Main Content */}
        <main className="flex-1 p-6 space-y-6 lg:ml-0">
          {/* Metrics Cards */}
          <LeadMetricsCards
            metrics={metrics}
            loading={loading}
          />

          {/* Filters Section */}
          <LeadFiltersSection
            filters={filters}
            sortConfig={sortConfig}
            onFiltersChange={handleFiltersChange}
            onSortChange={handleSortChange}
            pagination={pagination}
            onPageChange={handlePageChange}
          />

          {/* Bulk Actions Bar */}
          {hasSelection && (
            <BulkActionsBar
              selectedCount={selectedCount}
              totalCount={totalCount}
              onBulkAction={handleBulkAction}
              onSelectAll={handleSelectAll}
              onClearSelection={handleClearSelection}
            />
          )}

          {/* Lead List Table */}
          <LeadListTable
            leads={leads}
            loading={loading}
            error={error}
            selectedLeads={selectedLeads}
            sortConfig={sortConfig}
            onLeadSelection={handleLeadSelection}
            onSortChange={handleSortChange}
            onRefresh={handleRefresh}
            onViewLead={handleViewLead}
          />
        </main>
      </div>

      {/* Lead Detail Modal */}
      <LeadDetailModal
        leadId={selectedLeadId}
        isOpen={showLeadDetail}
        onClose={handleCloseLeadDetail}
      />
    </div>
  )
}
