'use client'

import { Campaign } from '@/lib/data/campaign-interfaces'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

interface CampaignModalProps {
  campaign: Campaign | null
  isOpen: boolean
  onClose: () => void
  onDelete: (campaignId: string) => void
}

export const CampaignModal: React.FC<CampaignModalProps> = ({
  campaign,
  isOpen,
  onClose,
  onDelete
}) => {
  if (!isOpen || !campaign) return null

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date))
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        ></div>

        {/* Modal */}
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          {/* Header */}
          <div className="bg-white px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{campaign.name}</h3>
                <p className="text-gray-600 mt-1">{campaign.description}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {/* Edit functionality */}}
                >
                  <Icon name="edit" className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDelete(campaign.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Icon name="trash" className="h-4 w-4 mr-2" />
                  Delete
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                >
                  <Icon name="x" className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="bg-white px-6 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - Campaign Details */}
              <div className="space-y-6">
                {/* Basic Info */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Campaign Details</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium capitalize">{campaign.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        campaign.status === 'active' ? 'bg-green-100 text-green-800' :
                        campaign.status === 'inactive' ? 'bg-gray-100 text-gray-800' :
                        campaign.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {campaign.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Priority:</span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        campaign.priority === 'high' ? 'bg-red-100 text-red-800' :
                        campaign.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {campaign.priority}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Created:</span>
                      <span className="font-medium">{formatDate(campaign.createdAt)}</span>
                    </div>
                  </div>
                </div>

                {/* Objectives */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Objectives</h4>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium text-gray-700">Primary:</p>
                      <p className="text-gray-600">{campaign.objectives.primary}</p>
                    </div>
                    {campaign.objectives.secondary.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700">Secondary:</p>
                        <ul className="list-disc list-inside text-gray-600">
                          {campaign.objectives.secondary.map((objective, index) => (
                            <li key={index}>{objective}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Budget</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Allocated:</span>
                      <span className="font-medium">{formatCurrency(campaign.budget.allocated)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Spent:</span>
                      <span className="font-medium">{formatCurrency(campaign.budget.spent)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Remaining:</span>
                      <span className="font-medium">{formatCurrency(campaign.budget.allocated - campaign.budget.spent)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(campaign.budget.spent / campaign.budget.allocated) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Start Date:</span>
                      <span className="font-medium">{formatDate(campaign.timeline.startDate)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">End Date:</span>
                      <span className="font-medium">{formatDate(campaign.timeline.endDate)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{campaign.timeline.duration} days</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Metrics */}
              <div className="space-y-6">
                {/* Performance Metrics */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-blue-600">
                        {campaign.metrics.reach.total.toLocaleString()}
                      </div>
                      <div className="text-sm text-blue-600">Total Reach</div>
                      <div className="text-xs text-gray-500">
                        Target: {campaign.metrics.reach.target.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-green-600">
                        {campaign.metrics.conversions.leads}
                      </div>
                      <div className="text-sm text-green-600">Leads Generated</div>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-purple-600">
                        {campaign.metrics.conversions.sales}
                      </div>
                      <div className="text-sm text-purple-600">Sales</div>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-yellow-600">
                        {formatCurrency(campaign.metrics.conversions.revenue)}
                      </div>
                      <div className="text-sm text-yellow-600">Revenue</div>
                    </div>
                  </div>
                </div>

                {/* Engagement Metrics */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Engagement</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Clicks:</span>
                      <span className="font-medium">{campaign.metrics.engagement.clicks.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Opens:</span>
                      <span className="font-medium">{campaign.metrics.engagement.opens.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shares:</span>
                      <span className="font-medium">{campaign.metrics.engagement.shares.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Comments:</span>
                      <span className="font-medium">{campaign.metrics.engagement.comments.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* ROI */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Return on Investment</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Investment:</span>
                      <span className="font-medium">{formatCurrency(campaign.metrics.roi.investment)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Return:</span>
                      <span className="font-medium">{formatCurrency(campaign.metrics.roi.return)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">ROI:</span>
                      <span className="font-medium text-green-600">
                        {formatPercentage(campaign.metrics.roi.percentage)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Channels */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Channels</h4>
                  <div className="space-y-2">
                    {campaign.channels.digital.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700">Digital:</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {campaign.channels.digital.map((channel) => (
                            <span key={channel} className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                              {channel}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {campaign.channels.social.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700">Social:</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {campaign.channels.social.map((channel) => (
                            <span key={channel} className="inline-flex items-center px-2 py-1 rounded text-xs bg-green-100 text-green-800">
                              {channel}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {campaign.channels.traditional.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700">Traditional:</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {campaign.channels.traditional.map((channel) => (
                            <span key={channel} className="inline-flex items-center px-2 py-1 rounded text-xs bg-purple-100 text-purple-800">
                              {channel}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button onClick={() => {/* Edit functionality */}}>
                Edit Campaign
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
