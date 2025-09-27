/**
 * Lead Detail Modal Component
 * Modal view for detailed lead information with tabs
 */

'use client'

import { useState, useEffect } from 'react'
import { Icon } from '@/components/ui/Icon'
import { Lead } from '../types/lead'
import { LeadService } from '../services/lead-service'

interface LeadDetailModalProps {
  leadId: string | null
  isOpen: boolean
  onClose: () => void
}

type TabType = 'overview' | 'activity' | 'notes' | 'documents'

const tabs: { id: TabType; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: 'user' },
  { id: 'activity', label: 'Activity', icon: 'clock' },
  { id: 'notes', label: 'Notes', icon: 'comment' },
  { id: 'documents', label: 'Documents', icon: 'file-invoice' }
]

export default function LeadDetailModal({ leadId, isOpen, onClose }: LeadDetailModalProps) {
  const [lead, setLead] = useState<Lead | null>(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('overview')

  // Load lead data when modal opens
  useEffect(() => {
    if (isOpen && leadId) {
      loadLead(leadId)
    }
  }, [isOpen, leadId])

  const loadLead = async (id: string) => {
    setLoading(true)
    try {
      const leadData = await LeadService.getLeadById(id)
      setLead(leadData)
    } catch (error) {
      console.error('Failed to load lead:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            {lead && (
              <>
                <img
                  src={lead.customerInfo.avatar}
                  alt={lead.customerInfo.name}
                  className="w-12 h-12 rounded-2xl"
                />
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{lead.customerInfo.name}</h2>
                  <p className="text-gray-600">{lead.customerInfo.email}</p>
                </div>
              </>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Icon name="times" size="lg" />
          </button>
        </div>

        {loading ? (
          <div className="p-8 text-center">
            <Icon name="spinner" className="text-purple-600 text-4xl mb-4" spin />
            <p className="text-gray-600">Loading lead details...</p>
          </div>
        ) : lead ? (
          <>
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-purple-600 text-purple-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon name={tab.icon} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Customer Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-2xl p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Customer Information</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Phone:</span>
                          <span className="font-medium">{lead.customerInfo.phone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Age:</span>
                          <span className="font-medium">{lead.customerInfo.age || 'N/A'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Location:</span>
                          <span className="font-medium">{lead.customerInfo.location || 'N/A'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Lead Information</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          <span className={`px-2 py-1 ${lead.status.bgColor} ${lead.status.color} rounded-full text-xs font-medium`}>
                            {lead.status.label}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Priority:</span>
                          <span className={`px-2 py-1 ${lead.priority.bgColor} ${lead.priority.color} rounded-full text-xs font-medium`}>
                            {lead.priority.label}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Created:</span>
                          <span className="font-medium">{formatDate(lead.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Campaign and Value */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-2xl p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Campaign Details</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Campaign:</span>
                          <span className="font-medium">{lead.campaign.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Source:</span>
                          <span className="font-medium">{lead.source}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Type:</span>
                          <span className="font-medium">{lead.campaign.type}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Estimated Value</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Amount:</span>
                          <span className="font-bold text-lg">{formatCurrency(lead.estimatedValue.amount)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Type:</span>
                          <span className="font-medium">{lead.estimatedValue.type.replace('-', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Category:</span>
                          <span className={`font-medium ${
                            lead.estimatedValue.category === 'high' ? 'text-green-600' :
                            lead.estimatedValue.category === 'medium' ? 'text-yellow-600' : 'text-gray-600'
                          }`}>
                            {lead.estimatedValue.category.charAt(0).toUpperCase() + lead.estimatedValue.category.slice(1)} Value
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Next Action */}
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Next Action</h3>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{lead.nextAction.type}</p>
                        <p className="text-sm text-gray-600">{lead.nextAction.description}</p>
                        <p className="text-xs text-gray-500">Due: {formatDate(lead.nextAction.dueDate)}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        lead.nextAction.status === 'overdue' ? 'bg-red-100 text-red-700' :
                        lead.nextAction.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {lead.nextAction.status.charAt(0).toUpperCase() + lead.nextAction.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="text-center py-8">
                  <Icon name="clock" className="text-gray-400 text-4xl mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Activity Timeline</h3>
                  <p className="text-gray-600">Activity tracking will be implemented in the next phase.</p>
                </div>
              )}

              {activeTab === 'notes' && (
                <div className="text-center py-8">
                  <Icon name="comment" className="text-gray-400 text-4xl mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Notes & Comments</h3>
                  <p className="text-gray-600">Notes functionality will be implemented in the next phase.</p>
                </div>
              )}

              {activeTab === 'documents' && (
                <div className="text-center py-8">
                  <Icon name="file-invoice" className="text-gray-400 text-4xl mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Documents & Files</h3>
                  <p className="text-gray-600">Document management will be implemented in the next phase.</p>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex space-x-3">
                <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors">
                  <Icon name="phone" className="mr-2" />
                  Call Customer
                </button>
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                  <Icon name="envelope" className="mr-2" />
                  Send Email
                </button>
              </div>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors"
              >
                Close
              </button>
            </div>
          </>
        ) : (
          <div className="p-8 text-center">
            <Icon name="exclamation-triangle" className="text-red-500 text-4xl mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Lead Not Found</h3>
            <p className="text-gray-600">The requested lead could not be found.</p>
          </div>
        )}
      </div>
    </div>
  )
}
