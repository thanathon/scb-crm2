'use client'

import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

interface CampaignHeaderProps {
  totalCampaigns?: number
  activeCampaigns?: number
  monthlyRevenue?: number
  onCreateCampaign?: () => void
}

export const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  totalCampaigns = 0,
  activeCampaigns = 0,
  monthlyRevenue = 0,
  onCreateCampaign
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0
    }).format(amount)
  }

  return (
    <header className="bg-white border-b border-gray-200">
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
                    <p className="text-2xl font-bold text-blue-900">{totalCampaigns}</p>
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
                    <p className="text-2xl font-bold text-green-900">{activeCampaigns}</p>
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
                    <p className="text-2xl font-bold text-purple-900">{formatCurrency(monthlyRevenue)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Actions */}
          <div className="ml-6 flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => {/* Export functionality */}}
              className="flex items-center space-x-2"
            >
              <Icon name="download" className="h-4 w-4" />
              <span>Export</span>
            </Button>
            
            <Button
              onClick={onCreateCampaign}
              className="flex items-center space-x-2"
            >
              <Icon name="plus" className="h-4 w-4" />
              <span>Create Campaign</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}