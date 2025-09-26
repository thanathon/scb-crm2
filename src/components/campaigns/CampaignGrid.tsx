'use client'

import { Campaign } from '@/lib/data/campaign-interfaces'
import { CampaignCard } from './CampaignCard'
import { MonthlyCampaignCard } from './MonthlyCampaignCard'

interface CampaignGridProps {
  campaigns: Campaign[]
  loading: boolean
  onCampaignClick: (campaign: Campaign) => void
}

export const CampaignGrid: React.FC<CampaignGridProps> = ({
  campaigns,
  loading,
  onCampaignClick
}) => {
  if (loading) {
    return <CampaignGridSkeleton />
  }

  if (campaigns.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto h-24 w-24 text-gray-400">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="mt-4 text-lg font-medium text-gray-900">No campaigns found</h3>
        <p className="mt-2 text-gray-500">Get started by creating your first campaign.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {campaigns.map((campaign) => {
        // Check if it's a monthly campaign
        if (campaign.type === 'monthly' && 'month' in campaign) {
          return (
            <MonthlyCampaignCard
              key={campaign.id}
              campaign={campaign as any}
              onClick={() => onCampaignClick(campaign)}
            />
          )
        }
        
        return (
          <CampaignCard
            key={campaign.id}
            campaign={campaign}
            onClick={() => onCampaignClick(campaign)}
          />
        )
      })}
    </div>
  )
}

const CampaignGridSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse">
          <div className="flex items-center justify-between mb-4">
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
          </div>
          <div className="mt-4 flex space-x-2">
            <div className="h-6 bg-gray-200 rounded w-16"></div>
            <div className="h-6 bg-gray-200 rounded w-20"></div>
          </div>
        </div>
      ))}
    </div>
  )
}