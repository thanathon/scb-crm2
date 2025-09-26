'use client'

import { MonthlyCampaign } from '@/lib/data/campaign-interfaces'
import { Icon } from '@/components/ui/Icon'

interface MonthlyCampaignCardProps {
  campaign: MonthlyCampaign
  onClick: () => void
}

export const MonthlyCampaignCard: React.FC<MonthlyCampaignCardProps> = ({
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
      className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-lg text-white cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
      onClick={onClick}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="calendar" className="h-5 w-5 text-blue-200" />
              <span className="text-sm font-medium text-blue-200">
                {campaign.month} {campaign.year}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{campaign.name}</h3>
            <p className="text-blue-100 text-sm line-clamp-2">{campaign.description}</p>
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

        {/* Seasonal Theme */}
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="star" className="h-4 w-4 text-yellow-300" />
            <span className="text-sm font-medium text-blue-200">Seasonal Theme</span>
          </div>
          <p className="text-white font-medium">{campaign.seasonalTheme}</p>
        </div>

        {/* Monthly Goals Progress */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-blue-200 mb-3">Monthly Goals</h4>
          <div className="space-y-3">
            {/* Target Leads */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-blue-200">Target Leads</span>
                <span className="text-white font-medium">
                  {campaign.metrics.conversions.leads} / {campaign.monthlyGoals.targetLeads}
                </span>
              </div>
              <div className="w-full bg-blue-800 rounded-full h-2">
                <div 
                  className="bg-yellow-400 h-2 rounded-full" 
                  style={{ 
                    width: `${Math.min((campaign.metrics.conversions.leads / campaign.monthlyGoals.targetLeads) * 100, 100)}%` 
                  }}
                ></div>
              </div>
            </div>

            {/* Target Sales */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-blue-200">Target Sales</span>
                <span className="text-white font-medium">
                  {campaign.metrics.conversions.sales} / {campaign.monthlyGoals.targetSales}
                </span>
              </div>
              <div className="w-full bg-blue-800 rounded-full h-2">
                <div 
                  className="bg-green-400 h-2 rounded-full" 
                  style={{ 
                    width: `${Math.min((campaign.metrics.conversions.sales / campaign.monthlyGoals.targetSales) * 100, 100)}%` 
                  }}
                ></div>
              </div>
            </div>

            {/* Target Revenue */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-blue-200">Target Revenue</span>
                <span className="text-white font-medium">
                  {formatCurrency(campaign.metrics.conversions.revenue)} / {formatCurrency(campaign.monthlyGoals.targetRevenue)}
                </span>
              </div>
              <div className="w-full bg-blue-800 rounded-full h-2">
                <div 
                  className="bg-purple-400 h-2 rounded-full" 
                  style={{ 
                    width: `${Math.min((campaign.metrics.conversions.revenue / campaign.monthlyGoals.targetRevenue) * 100, 100)}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Special Offers */}
        {campaign.specialOffers.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="gift" className="h-4 w-4 text-yellow-300" />
              <span className="text-sm font-medium text-blue-200">Special Offers</span>
            </div>
            <div className="space-y-2">
              {campaign.specialOffers.slice(0, 2).map((offer) => (
                <div key={offer.id} className="bg-white/10 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium text-sm">{offer.title}</p>
                      <p className="text-blue-200 text-xs">{offer.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-yellow-300 font-bold text-sm">
                        {offer.discount.type === 'percentage' 
                          ? `${offer.discount.value}% OFF`
                          : `฿${offer.discount.value} OFF`
                        }
                      </p>
                      {offer.redemptionCode && (
                        <p className="text-blue-200 text-xs">Code: {offer.redemptionCode}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {campaign.specialOffers.length > 2 && (
                <p className="text-blue-200 text-xs">
                  +{campaign.specialOffers.length - 2} more offers
                </p>
              )}
            </div>
          </div>
        )}

        {/* Timeline Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-blue-200 mb-1">
            <span>Campaign Progress</span>
            <span>{formatDate(campaign.timeline.startDate)} - {formatDate(campaign.timeline.endDate)}</span>
          </div>
          <div className="w-full bg-blue-800 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-xs text-blue-200 mt-1">
            {Math.round(progressPercentage)}% complete
          </p>
        </div>

        {/* Budget */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-blue-200 mb-1">
            <span>Budget</span>
            <span>{formatCurrency(campaign.budget.spent)} / {formatCurrency(campaign.budget.allocated)}</span>
          </div>
          <div className="w-full bg-blue-800 rounded-full h-2">
            <div 
              className="bg-yellow-400 h-2 rounded-full" 
              style={{ width: `${(campaign.budget.spent / campaign.budget.allocated) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {campaign.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag}
              className="inline-flex items-center px-2 py-1 rounded text-xs bg-white/20 text-white"
            >
              {tag}
            </span>
          ))}
          {campaign.tags.length > 3 && (
            <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-white/20 text-white">
              +{campaign.tags.length - 3} more
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
