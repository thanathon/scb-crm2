'use client'

import { useCampaigns } from '@/contexts/CampaignContext'
import { CampaignGrid } from './CampaignGrid'
import { CampaignModal } from './CampaignModal'
import { CampaignFilters } from './CampaignFilters'
import { Icon } from '@/components/ui/Icon'

export const CampaignLayout: React.FC = () => {
  const { 
    campaigns, 
    loading, 
    error, 
    selectedCampaign, 
    modalOpen,
    openModal,
    closeModal,
    deleteCampaign
  } = useCampaigns()

  const handleCampaignClick = (campaign: any) => {
    openModal(campaign)
  }

  const handleDeleteCampaign = async (campaignId: string) => {
    if (confirm('Are you sure you want to delete this campaign?')) {
      await deleteCampaign(campaignId)
      closeModal()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Campaign Header with Stats */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            {/* Title and Stats */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">Campaign Management</h1>
              <p className="mt-2 text-gray-600">Manage and track your marketing campaigns</p>
              
              {/* Stats */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Icon name="chart-bar" className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-blue-600">Total Campaigns</p>
                      <p className="text-2xl font-bold text-blue-900">{campaigns.length}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Icon name="play" className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-green-600">Active Campaigns</p>
                      <p className="text-2xl font-bold text-green-900">
                        {campaigns.filter(c => c.status === 'active').length}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Icon name="dollar-sign" className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-purple-600">Monthly Revenue</p>
                      <p className="text-2xl font-bold text-purple-900">
                        {new Intl.NumberFormat('th-TH', {
                          style: 'currency',
                          currency: 'THB',
                          minimumFractionDigits: 0
                        }).format(
                          campaigns.reduce((sum, c) => sum + c.metrics.conversions.revenue, 0)
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CampaignFilters />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600">{error}</p>
          </div>
        )}
        
        <CampaignGrid 
          campaigns={campaigns}
          loading={loading}
          onCampaignClick={handleCampaignClick}
        />
      </main>

      <CampaignModal 
        campaign={selectedCampaign}
        isOpen={modalOpen}
        onClose={closeModal}
        onDelete={handleDeleteCampaign}
      />
    </div>
  )
}
