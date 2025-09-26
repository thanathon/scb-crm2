'use client'

import { Campaign } from '@/lib/data/campaign-interfaces'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

interface CampaignCardProps {
  campaign: Campaign
  onClick: () => void
}

export const CampaignCard: React.FC<CampaignCardProps> = ({
  campaign,
  onClick
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-gray-100 text-gray-800'
      case 'draft':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      case 'paused':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getDaysElapsed = (startDate: Date, currentDate: Date) => {
    const diffTime = currentDate.getTime() - new Date(startDate).getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const progressPercentage = Math.min(
    (getDaysElapsed(campaign.timeline.startDate, new Date()) / campaign.timeline.duration) * 100,
    100
  )

  return (
    <div 
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-shadow duration-200"
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{campaign.name}</h3>
          <p className="text-sm text-gray-600 line-clamp-2">{campaign.description}</p>
        </div>
        <div className="ml-4 flex space-x-2">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
            {campaign.status}
          </span>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(campaign.priority)}`}>
            {campaign.priority}
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">{campaign.metrics.reach.total.toLocaleString()}</p>
          <p className="text-xs text-gray-500">Reach</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">{campaign.metrics.conversions.leads}</p>
          <p className="text-xs text-gray-500">Leads</p>
        </div>
      </div>

      {/* Budget */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Budget</span>
          <span>{formatCurrency(campaign.budget.spent)} / {formatCurrency(campaign.budget.allocated)}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full" 
            style={{ width: `${(campaign.budget.spent / campaign.budget.allocated) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Timeline</span>
          <span>{formatDate(campaign.timeline.startDate)} - {formatDate(campaign.timeline.endDate)}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-green-600 h-2 rounded-full" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {Math.round(progressPercentage)}% complete
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1">
        {campaign.tags.slice(0, 3).map((tag) => (
          <span 
            key={tag}
            className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-700"
          >
            {tag}
          </span>
        ))}
        {campaign.tags.length > 3 && (
          <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-700">
            +{campaign.tags.length - 3} more
          </span>
        )}
      </div>
    </div>
  )
}