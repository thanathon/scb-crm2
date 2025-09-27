/**
 * Lead Mobile Card Component
 * Mobile-optimized card view for leads
 */

'use client'

import { Icon } from '@/components/ui/Icon'
import { Lead } from '../types/lead'

interface LeadMobileCardProps {
  lead: Lead
  isSelected: boolean
  onSelect: (checked: boolean) => void
  onViewLead: (leadId: string) => void
  onAction: (leadId: string, action: string) => void
}

export default function LeadMobileCard({
  lead,
  isSelected,
  onSelect,
  onViewLead,
  onAction
}: LeadMobileCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 48) return '1d ago'
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  const getPriorityBorderColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500'
      case 'medium': return 'border-l-yellow-500'
      case 'low': return 'border-l-green-500'
      default: return 'border-l-gray-500'
    }
  }

  const getNextActionStyling = (status: string) => {
    switch (status) {
      case 'overdue':
        return { color: 'text-red-600', bgColor: 'bg-red-100' }
      case 'scheduled':
        return { color: 'text-blue-600', bgColor: 'bg-blue-100' }
      default:
        return { color: 'text-green-600', bgColor: 'bg-green-100' }
    }
  }

  const nextActionStyling = getNextActionStyling(lead.nextAction.status)

  return (
    <div className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-100 border-l-4 ${getPriorityBorderColor(lead.priority.value)} hover:shadow-md transition-shadow`}>
      {/* Header with selection and customer info */}
      <div className="flex items-start space-x-3 mb-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => onSelect(e.target.checked)}
          className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-600 mt-1"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-3">
            <img
              src={lead.customerInfo.avatar}
              alt={lead.customerInfo.name}
              className="w-12 h-12 rounded-2xl flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">{lead.customerInfo.name}</h3>
              <p className="text-sm text-gray-600 truncate">{lead.customerInfo.phone}</p>
              <p className="text-xs text-gray-500 truncate">{lead.customerInfo.email}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {lead.customerInfo.age && (
          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs">
            Age: {lead.customerInfo.age}
          </span>
        )}
        {lead.customerInfo.location && (
          <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs">
            {lead.customerInfo.location}
          </span>
        )}
        {lead.customerInfo.isExistingCustomer && (
          <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs">
            Existing Customer
          </span>
        )}
      </div>

      {/* Campaign and Status */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-xs text-gray-500 mb-1">Campaign</p>
          <span className={`px-2 py-1 ${lead.campaign.bgColor} ${lead.campaign.color} rounded-full text-xs font-medium`}>
            {lead.campaign.name}
          </span>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Status</p>
          <span className={`px-2 py-1 ${lead.status.bgColor} ${lead.status.color} rounded-full text-xs font-medium`}>
            {lead.status.label}
          </span>
        </div>
      </div>

      {/* Priority and Value */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-xs text-gray-500 mb-1">Priority</p>
          <div className="flex items-center space-x-1">
            <span className={`px-2 py-1 ${lead.priority.bgColor} ${lead.priority.color} rounded-full text-xs font-medium`}>
              {lead.priority.label}
            </span>
            <div className="flex">
              {[...Array(3)].map((_, i) => (
                <Icon
                  key={i}
                  name="star"
                  className={`text-xs ${
                    i < Math.min(lead.priority.score, 3)
                      ? lead.priority.value === 'high' ? 'text-red-500' :
                        lead.priority.value === 'medium' ? 'text-yellow-500' : 'text-green-500'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Estimated Value</p>
          <p className="font-semibold text-gray-900">{formatCurrency(lead.estimatedValue.amount)}</p>
        </div>
      </div>

      {/* Last Activity and Next Action */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Last Activity</p>
            <p className="text-sm font-medium text-gray-900">{lead.lastActivity.type}</p>
            <p className="text-xs text-gray-400">{formatDate(lead.lastActivity.date)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Next Action</p>
            <p className={`text-sm font-medium ${nextActionStyling.color}`}>
              {lead.nextAction.type}
            </p>
            <span className={`px-2 py-1 ${nextActionStyling.bgColor} ${nextActionStyling.color} rounded-lg text-xs`}>
              {lead.nextAction.status === 'overdue' ? 'Overdue' : 
               lead.nextAction.status === 'scheduled' ? 'Scheduled' : 'On Track'}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex space-x-2">
          <button
            onClick={() => onAction(lead.id, 'call')}
            className="flex items-center px-3 py-2 bg-green-100 text-green-600 rounded-xl hover:bg-green-200 transition-colors text-sm"
          >
            <Icon name="phone" className="mr-1 text-xs" />
            Call
          </button>
          <button
            onClick={() => onAction(lead.id, 'email')}
            className="flex items-center px-3 py-2 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors text-sm"
          >
            <Icon name="envelope" className="mr-1 text-xs" />
            Email
          </button>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onViewLead(lead.id)}
            className="flex items-center px-3 py-2 bg-purple-100 text-purple-600 rounded-xl hover:bg-purple-200 transition-colors text-sm"
          >
            <Icon name="eye" className="mr-1 text-xs" />
            View
          </button>
          <button
            onClick={() => onAction(lead.id, 'more')}
            className="w-8 h-8 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center"
          >
            <Icon name="ellipsis-vertical" className="text-xs" />
          </button>
        </div>
      </div>
    </div>
  )
}
