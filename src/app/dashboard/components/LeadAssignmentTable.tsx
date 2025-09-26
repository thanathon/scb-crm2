'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icon } from '@/components/ui/Icon'
import { LeadAssignment } from '../types/dashboard'

interface LeadAssignmentTableProps {
  leads: LeadAssignment[]
  leadStatusData: any[]
}

interface LeadRowProps {
  lead: LeadAssignment
  onAction: (leadId: string, action: string) => void
}

function LeadRow({ lead, onAction }: LeadRowProps) {
  const router = useRouter()

  const handleCustomerClick = () => {
    // Navigate to customer profile page
    // Map customer names to their actual IDs
    const customerIdMap: Record<string, string> = {
      'Anita Desai': 'cust-anita-desai',
      'Vikram Singh': 'cust-vikram-singh',
      'Sarah Johnson': 'cust-sarah-johnson',
      'Rajesh Kumar': 'cust-rajesh-kumar',
      'Priya Sharma': 'cust-priya-sharma'
    }

    const customerId = customerIdMap[lead.customer.name] || `cust-${lead.customer.name.toLowerCase().replace(/\s+/g, '-')}`
    router.push(`/customers/${customerId}`)
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours < 1) return 'Just now'
    if (hours === 1) return '1 hour ago'
    if (hours < 24) return `${hours} hours ago`
    
    const days = Math.floor(hours / 24)
    if (days === 1) return '1 day ago'
    if (days < 7) return `${days} days ago`
    
    const weeks = Math.floor(days / 7)
    if (weeks === 1) return '1 week ago'
    return `${weeks} weeks ago`
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'phone': return 'phone'
      case 'envelope': return 'envelope'
      case 'eye': return 'eye'
      default: return action
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'phone': return 'text-purple-600 hover:bg-purple-50'
      case 'envelope': return 'text-blue-600 hover:bg-blue-50'
      case 'eye': return 'text-gray-600 hover:bg-gray-50'
      default: return 'text-gray-600 hover:bg-gray-50'
    }
  }

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      {/* Lead Info */}
      <td className="p-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={handleCustomerClick}
            className="flex items-center space-x-3 hover:bg-gray-100 rounded-xl p-2 -m-2 transition-colors group"
            title={`View ${lead.customer.name}'s profile`}
          >
            <img
              src={lead.customer.avatar}
              alt={lead.customer.name}
              className="w-10 h-10 rounded-2xl object-cover group-hover:ring-2 group-hover:ring-purple-200 transition-all"
            />
            <div className="text-left">
              <p className="font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
                {lead.customer.name}
              </p>
              <p className="text-sm text-gray-500">{lead.customer.phone}</p>
            </div>
          </button>
        </div>
      </td>

      {/* Campaign */}
      <td className="p-4">
        <span className={`px-3 py-1 ${lead.campaign.bgColor} ${lead.campaign.color} rounded-full text-xs font-medium`}>
          {lead.campaign.name}
        </span>
      </td>

      {/* Status */}
      <td className="p-4">
        <span className={`px-3 py-1 ${lead.status.bgColor} ${lead.status.color} rounded-full text-xs font-medium`}>
          {lead.status.label}
        </span>
      </td>

      {/* Priority */}
      <td className="p-4">
        <span className={`px-3 py-1 ${lead.priority.bgColor} ${lead.priority.color} rounded-full text-xs font-medium`}>
          {lead.priority.label}
        </span>
      </td>

      {/* Assigned Time */}
      <td className="p-4 text-sm text-gray-600">
        {formatTimeAgo(lead.assignedAt)}
      </td>

      {/* Actions */}
      <td className="p-4">
        <div className="flex space-x-2">
          {lead.actions.map((action) => (
            <button
              key={action}
              onClick={() => onAction(lead.id, action)}
              className={`p-2 rounded-xl transition-colors ${getActionColor(action)}`}
              title={`${action.charAt(0).toUpperCase() + action.slice(1)} ${lead.customer.name}`}
            >
              <Icon name={getActionIcon(action)} />
            </button>
          ))}
        </div>
      </td>
    </tr>
  )
}

function LeadStatusChart({ data }: { data: any[] }) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Lead Status Distribution</h3>
      
      {/* Chart Placeholder */}
      <div className="h-64 mb-4 bg-gray-50 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
            <Icon name="chart-pie" className="text-gray-400 text-2xl" />
          </div>
          <p className="text-sm text-gray-500">Donut Chart</p>
          <p className="text-xs text-gray-400">Lead Status Distribution</p>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-600">{item.name}</span>
            </div>
            <span className="text-sm font-semibold">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function LeadAssignmentTable({ leads, leadStatusData }: LeadAssignmentTableProps) {
  const [campaignFilter, setCampaignFilter] = useState('all')

  const handleAction = (leadId: string, action: string) => {
    // TODO: Implement lead actions
    console.log('Lead action:', { leadId, action })
  }

  const handleViewAllLeads = () => {
    // TODO: Navigate to leads page
    console.log('Navigate to all leads')
  }

  const filteredLeads = campaignFilter === 'all' 
    ? leads 
    : leads.filter(lead => lead.campaign.type === campaignFilter)

  const campaignOptions = [
    { value: 'all', label: 'All Campaigns' },
    { value: 'health', label: 'Health Insurance' },
    { value: 'motor', label: 'Motor Insurance' },
    { value: 'life', label: 'Life Insurance' },
    { value: 'travel', label: 'Travel Insurance' }
  ]

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Lead Assignment Table */}
      <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Lead Assignments</h3>
          <div className="flex space-x-2">
            <button
              onClick={handleViewAllLeads}
              className="px-4 py-2 bg-purple-600 text-white rounded-2xl text-sm font-medium hover:bg-purple-700 transition-colors"
            >
              View All Leads
            </button>
            <select
              value={campaignFilter}
              onChange={(e) => setCampaignFilter(e.target.value)}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white"
            >
              {campaignOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 rounded-xl">
              <tr>
                <th className="text-left p-4 text-sm font-semibold text-gray-700 rounded-l-xl">
                  Lead
                </th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">
                  Campaign
                </th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">
                  Status
                </th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">
                  Priority
                </th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700">
                  Assigned
                </th>
                <th className="text-left p-4 text-sm font-semibold text-gray-700 rounded-r-xl">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <LeadRow
                  key={lead.id}
                  lead={lead}
                  onAction={handleAction}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredLeads.length === 0 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="users" className="text-gray-400 text-2xl" />
            </div>
            <h4 className="text-lg font-medium text-gray-600 mb-2">No leads found</h4>
            <p className="text-sm text-gray-500">
              {campaignFilter === 'all' 
                ? "No leads have been assigned yet."
                : `No leads found for the selected campaign filter.`
              }
            </p>
          </div>
        )}
      </div>

      {/* Lead Status Chart */}
      <LeadStatusChart data={leadStatusData} />
    </section>
  )
}
