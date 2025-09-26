'use client'

import { Icon } from '@/components/ui/Icon'
import { Campaign } from '../types/dashboard'

interface CampaignCardsProps {
  campaigns: Campaign[]
}

interface CampaignCardProps {
  campaign: Campaign
  onViewLeads: (campaignId: string) => void
  onViewAnalytics: (campaignId: string) => void
  onResume?: (campaignId: string) => void
}

function CampaignCard({ campaign, onViewLeads, onViewAnalytics, onResume }: CampaignCardProps) {
  const isPaused = campaign.status.value === 'paused'

  return (
    <div className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${campaign.iconBgColor} rounded-2xl flex items-center justify-center`}>
          <Icon name={campaign.icon} className={`${campaign.iconColor} text-xl`} />
        </div>
        <span className={`px-3 py-1 ${campaign.status.bgColor} ${campaign.status.color} rounded-full text-xs font-medium`}>
          {campaign.status.label}
        </span>
      </div>

      {/* Content */}
      <h4 className="text-lg font-semibold text-gray-900 mb-2">{campaign.name}</h4>
      <p className="text-sm text-gray-600 mb-4">{campaign.description}</p>

      {/* Metrics */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Total Leads:</span>
          <span className="font-semibold">{campaign.metrics.totalLeads}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Converted:</span>
          <span className="font-semibold text-green-600">{campaign.metrics.converted}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Conversion Rate:</span>
          <span className="font-semibold">{campaign.metrics.conversionRate}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        {isPaused ? (
          <button
            onClick={() => onResume?.(campaign.id)}
            className="flex-1 px-3 py-2 bg-purple-600 text-white rounded-xl text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            Resume
          </button>
        ) : (
          <button
            onClick={() => onViewLeads(campaign.id)}
            className={`flex-1 px-3 py-2 bg-gradient-to-r ${campaign.gradientFrom} ${campaign.gradientTo} text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all`}
          >
            View Leads
          </button>
        )}
        <button
          onClick={() => onViewAnalytics(campaign.id)}
          className="px-3 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm hover:bg-gray-200 transition-colors"
        >
          Analytics
        </button>
      </div>
    </div>
  )
}

export default function CampaignCards({ campaigns }: CampaignCardsProps) {
  const handleViewLeads = (campaignId: string) => {
    // TODO: Navigate to campaign leads
    console.log('View leads for campaign:', campaignId)
  }

  const handleViewAnalytics = (campaignId: string) => {
    // TODO: Navigate to campaign analytics
    console.log('View analytics for campaign:', campaignId)
  }

  const handleResume = (campaignId: string) => {
    // TODO: Resume campaign
    console.log('Resume campaign:', campaignId)
  }

  const handleCreateCampaign = () => {
    // TODO: Navigate to create campaign
    console.log('Create new campaign')
  }

  const handleExportData = () => {
    // TODO: Export campaign data
    console.log('Export campaign data')
  }

  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Active Campaigns</h3>
        <div className="flex space-x-2">
          <button
            onClick={handleCreateCampaign}
            className="px-4 py-2 bg-purple-600 text-white rounded-2xl text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            Create Campaign
          </button>
          <button
            onClick={handleExportData}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-2xl text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            Export Data
          </button>
        </div>
      </div>

      {/* Campaign Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((campaign) => (
          <CampaignCard
            key={campaign.id}
            campaign={campaign}
            onViewLeads={handleViewLeads}
            onViewAnalytics={handleViewAnalytics}
            onResume={handleResume}
          />
        ))}
      </div>

      {/* Empty State */}
      {campaigns.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="bullhorn" className="text-gray-400 text-2xl" />
          </div>
          <h4 className="text-lg font-medium text-gray-600 mb-2">No campaigns found</h4>
          <p className="text-sm text-gray-500 mb-4">
            Create your first campaign to start generating leads.
          </p>
          <button
            onClick={handleCreateCampaign}
            className="px-6 py-3 bg-purple-600 text-white rounded-2xl font-medium hover:bg-purple-700 transition-colors"
          >
            Create Your First Campaign
          </button>
        </div>
      )}
    </section>
  )
}
