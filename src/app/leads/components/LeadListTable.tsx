/**
 * Lead List Table Component
 * Main data table with sortable columns and lead information
 */

'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { Lead, LeadSortConfig } from '../types/lead'
import LeadMobileCard from './LeadMobileCard'

interface LeadListTableProps {
  leads: Lead[]
  loading: boolean
  error: string | null
  selectedLeads: string[]
  sortConfig: LeadSortConfig
  onLeadSelection: (leadIds: string[]) => void
  onSortChange: (sortConfig: LeadSortConfig) => void
  onRefresh: () => void
  onViewLead?: (leadId: string) => void
}

interface TableColumn {
  key: string
  label: string
  sortable: boolean
  sortKey?: string
}

const columns: TableColumn[] = [
  { key: 'select', label: '', sortable: false },
  { key: 'leadDetails', label: 'Lead Details', sortable: true, sortKey: 'customerName' },
  { key: 'campaign', label: 'Campaign Source', sortable: true, sortKey: 'campaignName' },
  { key: 'status', label: 'Status', sortable: true, sortKey: 'statusValue' },
  { key: 'priority', label: 'Priority', sortable: true, sortKey: 'priorityValue' },
  { key: 'estimatedValue', label: 'Estimated Value', sortable: true, sortKey: 'estimatedAmount' },
  { key: 'lastActivity', label: 'Last Activity', sortable: true, sortKey: 'updatedAt' },
  { key: 'nextAction', label: 'Next Action', sortable: false },
  { key: 'actions', label: 'Actions', sortable: false }
]

export default function LeadListTable({
  leads,
  loading,
  error,
  selectedLeads,
  sortConfig,
  onLeadSelection,
  onSortChange,
  onRefresh,
  onViewLead
}: LeadListTableProps) {
  const [showActionDropdown, setShowActionDropdown] = useState<string | null>(null)

  // Handle individual lead selection
  const handleLeadSelect = (leadId: string, checked: boolean) => {
    if (checked) {
      onLeadSelection([...selectedLeads, leadId])
    } else {
      onLeadSelection(selectedLeads.filter(id => id !== leadId))
    }
  }

  // Handle header checkbox (select all visible)
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onLeadSelection(leads.map(lead => lead.id))
    } else {
      onLeadSelection([])
    }
  }

  // Handle column sort
  const handleSort = (sortKey: string) => {
    const newSortConfig: LeadSortConfig = {
      field: sortKey as any,
      direction: sortConfig.field === sortKey && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    }
    onSortChange(newSortConfig)
  }

  // Handle lead actions
  const handleLeadAction = (leadId: string, action: string) => {
    console.log(`${action} action for lead ${leadId}`)
    setShowActionDropdown(null)
  }

  // Get priority border color
  const getPriorityBorderColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500'
      case 'medium': return 'border-l-yellow-500'
      case 'low': return 'border-l-green-500'
      default: return 'border-l-gray-500'
    }
  }

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Format date
  const formatDate = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours} hours ago`
    if (diffInHours < 48) return '1 day ago'
    return `${Math.floor(diffInHours / 24)} days ago`
  }

  // Get next action status styling
  const getNextActionStyling = (status: string) => {
    switch (status) {
      case 'overdue':
        return { color: 'text-red-600', bgColor: 'bg-red-100', label: 'Overdue' }
      case 'scheduled':
        return { color: 'text-blue-600', bgColor: 'bg-blue-100', label: 'Scheduled' }
      default:
        return { color: 'text-green-600', bgColor: 'bg-green-100', label: 'On Track' }
    }
  }

  if (loading) {
    return (
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-16 bg-gray-100 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 text-center">
          <Icon name="exclamation-triangle" className="text-red-500 text-4xl mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Leads</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={onRefresh}
            className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Mobile Card View */}
      <div className="block md:hidden">
        <div className="p-4 space-y-4">
          {leads.map((lead) => (
            <LeadMobileCard
              key={lead.id}
              lead={lead}
              isSelected={selectedLeads.includes(lead.id)}
              onSelect={(checked) => handleLeadSelect(lead.id, checked)}
              onViewLead={onViewLead || (() => {})}
              onAction={handleLeadAction}
            />
          ))}
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="text-left p-4">
                  {column.key === 'select' ? (
                    <input
                      type="checkbox"
                      checked={selectedLeads.length === leads.length && leads.length > 0}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-600"
                    />
                  ) : (
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-semibold text-gray-700">{column.label}</span>
                      {column.sortable && (
                        <button
                          onClick={() => handleSort(column.sortKey!)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Icon 
                            name={
                              sortConfig.field === column.sortKey
                                ? sortConfig.direction === 'asc' ? 'sort-up' : 'sort-down'
                                : 'sort'
                            } 
                            className="text-xs" 
                          />
                        </button>
                      )}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leads.map((lead) => {
              const nextActionStyling = getNextActionStyling(lead.nextAction.status)
              
              return (
                <tr
                  key={lead.id}
                  className={`hover:bg-gray-50 transition-colors border-l-4 ${getPriorityBorderColor(lead.priority.value)}`}
                >
                  {/* Checkbox */}
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedLeads.includes(lead.id)}
                      onChange={(e) => handleLeadSelect(lead.id, e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-600"
                    />
                  </td>

                  {/* Lead Details */}
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={lead.customerInfo.avatar}
                        alt={lead.customerInfo.name}
                        className="w-12 h-12 rounded-2xl"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{lead.customerInfo.name}</h4>
                        <p className="text-sm text-gray-600">{lead.customerInfo.phone}</p>
                        <p className="text-xs text-gray-500">{lead.customerInfo.email}</p>
                        <div className="flex items-center space-x-2 mt-1">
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
                      </div>
                    </div>
                  </td>

                  {/* Campaign Source */}
                  <td className="p-4">
                    <div className="flex flex-col space-y-1">
                      <span className={`px-3 py-1 ${lead.campaign.bgColor} ${lead.campaign.color} rounded-full text-xs font-medium`}>
                        {lead.campaign.name}
                      </span>
                      <p className="text-xs text-gray-500">{lead.source}</p>
                      <p className="text-xs text-gray-400">{formatDate(lead.createdAt)}</p>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="p-4">
                    <div className="flex flex-col space-y-1">
                      <span className={`px-3 py-1 ${lead.status.bgColor} ${lead.status.color} rounded-full text-xs font-medium`}>
                        {lead.status.label}
                      </span>
                      <p className="text-xs text-gray-500">
                        {lead.status.value === 'new' ? 'Uncontacted' : 'Last updated'}
                      </p>
                    </div>
                  </td>

                  {/* Priority */}
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 ${lead.priority.bgColor} ${lead.priority.color} rounded-full text-xs font-medium`}>
                        {lead.priority.label}
                      </span>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Icon
                            key={i}
                            name="star"
                            className={`text-xs ${
                              i < lead.priority.score
                                ? lead.priority.value === 'high' ? 'text-red-500' :
                                  lead.priority.value === 'medium' ? 'text-yellow-500' : 'text-green-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </td>

                  {/* Estimated Value */}
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(lead.estimatedValue.amount)}
                      </span>
                      <p className="text-xs text-gray-500">Annual Premium</p>
                      <p className={`text-xs font-medium ${
                        lead.estimatedValue.category === 'high' ? 'text-green-600' :
                        lead.estimatedValue.category === 'medium' ? 'text-yellow-600' : 'text-gray-600'
                      }`}>
                        {lead.estimatedValue.category.charAt(0).toUpperCase() + lead.estimatedValue.category.slice(1)} Value
                      </p>
                    </div>
                  </td>

                  {/* Last Activity */}
                  <td className="p-4">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm text-gray-900 font-medium">{lead.lastActivity.type}</p>
                      <p className="text-xs text-gray-500">{formatDate(lead.lastActivity.date)}</p>
                      <p className="text-xs text-gray-400">
                        {lead.lastActivity.outcome || lead.lastActivity.description}
                      </p>
                    </div>
                  </td>

                  {/* Next Action */}
                  <td className="p-4">
                    <div className="flex flex-col space-y-1">
                      <p className={`text-sm font-medium ${nextActionStyling.color}`}>
                        {lead.nextAction.type}
                      </p>
                      <p className="text-xs text-gray-500">
                        Due: {lead.nextAction.dueDate.toLocaleDateString()}
                      </p>
                      <span className={`px-2 py-1 ${nextActionStyling.bgColor} ${nextActionStyling.color} rounded-lg text-xs`}>
                        {nextActionStyling.label}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleLeadAction(lead.id, 'call')}
                        className="w-8 h-8 bg-green-100 text-green-600 rounded-xl hover:bg-green-200 transition-colors flex items-center justify-center"
                        title="Call"
                      >
                        <Icon name="phone" className="text-xs" />
                      </button>
                      <button
                        onClick={() => handleLeadAction(lead.id, 'email')}
                        className="w-8 h-8 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors flex items-center justify-center"
                        title="Email"
                      >
                        <Icon name="envelope" className="text-xs" />
                      </button>
                      <button
                        onClick={() => onViewLead ? onViewLead(lead.id) : handleLeadAction(lead.id, 'view')}
                        className="w-8 h-8 bg-purple-100 text-purple-600 rounded-xl hover:bg-purple-200 transition-colors flex items-center justify-center"
                        title="View Details"
                      >
                        <Icon name="eye" className="text-xs" />
                      </button>
                      <div className="relative">
                        <button
                          onClick={() => setShowActionDropdown(showActionDropdown === lead.id ? null : lead.id)}
                          className="w-8 h-8 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center"
                          title="More Actions"
                        >
                          <Icon name="ellipsis-vertical" className="text-xs" />
                        </button>
                        
                        {showActionDropdown === lead.id && (
                          <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-lg border border-gray-200 py-2 z-50">
                            <button
                              onClick={() => handleLeadAction(lead.id, 'edit')}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              Edit Lead
                            </button>
                            <button
                              onClick={() => handleLeadAction(lead.id, 'assign')}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              Assign Agent
                            </button>
                            <button
                              onClick={() => handleLeadAction(lead.id, 'duplicate')}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              Duplicate
                            </button>
                            <div className="border-t border-gray-100 my-2"></div>
                            <button
                              onClick={() => handleLeadAction(lead.id, 'archive')}
                              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                              Archive Lead
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Click outside to close action dropdown */}
      {showActionDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowActionDropdown(null)}
        />
      )}
    </section>
  )
}
