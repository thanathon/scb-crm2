/**
 * Lead Management Service
 * Handles all lead-related data operations
 */

import { 
  Lead, 
  LeadFilters, 
  LeadSortConfig, 
  LeadPagination, 
  LeadMetrics, 
  LeadListResponse,
  LeadActivity,
  LeadNote,
  LeadDocument,
  LeadFilterOptions
} from '../types/lead'

// Mock data for development - replace with actual API calls
const mockLeads: Lead[] = [
  {
    id: '1',
    customerInfo: {
      name: 'Anita Desai',
      email: 'anita.desai@email.com',
      phone: '+91 98765 43210',
      age: 32,
      location: 'Mumbai',
      avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg'
    },
    campaign: {
      id: 'health-drive',
      name: 'Health Insurance Drive',
      source: 'website',
      type: 'health',
      color: 'text-purple-700',
      bgColor: 'bg-purple-100'
    },
    status: {
      value: 'new',
      label: 'New',
      color: 'text-green-700',
      bgColor: 'bg-green-100',
      updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      updatedBy: 'system'
    },
    priority: {
      value: 'high',
      label: 'High',
      color: 'text-red-700',
      bgColor: 'bg-red-100',
      score: 5
    },
    estimatedValue: {
      amount: 45000,
      currency: 'INR',
      category: 'high',
      type: 'annual-premium'
    },
    lastActivity: {
      type: 'Lead Created',
      description: 'Auto-assigned',
      date: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    nextAction: {
      type: 'Initial Call',
      description: 'Contact customer for initial consultation',
      dueDate: new Date(Date.now() - 2 * 60 * 60 * 1000), // Overdue
      status: 'overdue',
      priority: 'high'
    },
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    source: 'Website Form',
    leadScore: 85
  },
  {
    id: '2',
    customerInfo: {
      name: 'Vikram Singh',
      email: 'vikram.singh@email.com',
      phone: '+91 87654 32109',
      age: 28,
      location: 'Delhi',
      avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg'
    },
    campaign: {
      id: 'motor-renewal',
      name: 'Motor Insurance',
      source: 'referral',
      type: 'motor',
      color: 'text-green-700',
      bgColor: 'bg-green-100'
    },
    status: {
      value: 'in-progress',
      label: 'In Progress',
      color: 'text-yellow-700',
      bgColor: 'bg-yellow-100',
      updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      updatedBy: 'agent-1'
    },
    priority: {
      value: 'medium',
      label: 'Medium',
      color: 'text-yellow-700',
      bgColor: 'bg-yellow-100',
      score: 3
    },
    estimatedValue: {
      amount: 28500,
      currency: 'INR',
      category: 'medium',
      type: 'annual-premium'
    },
    lastActivity: {
      type: 'Phone Call',
      description: 'Discussed policy options',
      date: new Date(Date.now() - 6 * 60 * 60 * 1000),
      duration: 12
    },
    nextAction: {
      type: 'Send Quote',
      description: 'Prepare and send insurance quote',
      dueDate: new Date(Date.now() + 18 * 60 * 60 * 1000), // Tomorrow
      status: 'scheduled',
      priority: 'medium'
    },
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    source: 'Referral',
    leadScore: 72
  },
  {
    id: '3',
    customerInfo: {
      name: 'Meera Patel',
      email: 'meera.patel@email.com',
      phone: '+91 76543 21098',
      age: 35,
      location: 'Bangalore',
      avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg',
      isExistingCustomer: true
    },
    campaign: {
      id: 'life-plus',
      name: 'Life Insurance Plus',
      source: 'direct-sales',
      type: 'life',
      color: 'text-blue-700',
      bgColor: 'bg-blue-100'
    },
    status: {
      value: 'quoted',
      label: 'Quoted',
      color: 'text-blue-700',
      bgColor: 'bg-blue-100',
      updatedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
      updatedBy: 'agent-2'
    },
    priority: {
      value: 'low',
      label: 'Low',
      color: 'text-green-700',
      bgColor: 'bg-green-100',
      score: 2
    },
    estimatedValue: {
      amount: 52000,
      currency: 'INR',
      category: 'high',
      type: 'annual-premium'
    },
    lastActivity: {
      type: 'Quote Sent',
      description: 'Email opened',
      date: new Date(Date.now() - 48 * 60 * 60 * 1000)
    },
    nextAction: {
      type: 'Follow-up Call',
      description: 'Follow up on sent quote',
      dueDate: new Date(Date.now() + 4 * 60 * 60 * 1000), // Today evening
      status: 'scheduled',
      priority: 'low'
    },
    createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
    source: 'Direct Sales',
    leadScore: 68
  }
]

export class LeadService {
  /**
   * Get leads with filtering, sorting, and pagination
   */
  static async getLeads(
    filters: LeadFilters = {},
    sortConfig: LeadSortConfig = { field: 'createdAt', direction: 'desc' },
    pagination: Partial<LeadPagination> = { page: 1, limit: 25 }
  ): Promise<LeadListResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))

    let filteredLeads = [...mockLeads]

    // Apply filters
    if (filters.status) {
      filteredLeads = filteredLeads.filter(lead => lead.status.value === filters.status)
    }
    if (filters.priority) {
      filteredLeads = filteredLeads.filter(lead => lead.priority.value === filters.priority)
    }
    if (filters.campaign) {
      filteredLeads = filteredLeads.filter(lead => lead.campaign.id === filters.campaign)
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filteredLeads = filteredLeads.filter(lead => 
        lead.customerInfo.name.toLowerCase().includes(searchLower) ||
        lead.customerInfo.email.toLowerCase().includes(searchLower) ||
        lead.customerInfo.phone.includes(searchLower)
      )
    }

    // Apply sorting
    filteredLeads.sort((a, b) => {
      let aValue: any, bValue: any

      switch (sortConfig.field) {
        case 'customerName':
          aValue = a.customerInfo.name
          bValue = b.customerInfo.name
          break
        case 'campaignName':
          aValue = a.campaign.name
          bValue = b.campaign.name
          break
        case 'statusValue':
          aValue = a.status.value
          bValue = b.status.value
          break
        case 'priorityValue':
          aValue = a.priority.score
          bValue = b.priority.score
          break
        case 'estimatedAmount':
          aValue = a.estimatedValue.amount
          bValue = b.estimatedValue.amount
          break
        default:
          aValue = a[sortConfig.field as keyof Lead]
          bValue = b[sortConfig.field as keyof Lead]
      }

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1
      return 0
    })

    // Apply pagination
    const page = pagination.page || 1
    const limit = pagination.limit || 25
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedLeads = filteredLeads.slice(startIndex, endIndex)

    // Calculate metrics
    const metrics = this.calculateMetrics(mockLeads)

    return {
      leads: paginatedLeads,
      pagination: {
        page,
        limit,
        total: filteredLeads.length,
        totalPages: Math.ceil(filteredLeads.length / limit)
      },
      metrics
    }
  }

  /**
   * Get a single lead by ID
   */
  static async getLeadById(id: string): Promise<Lead | null> {
    await new Promise(resolve => setTimeout(resolve, 200))
    return mockLeads.find(lead => lead.id === id) || null
  }

  /**
   * Calculate lead metrics
   */
  private static calculateMetrics(leads: Lead[]): LeadMetrics {
    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

    return {
      totalActive: leads.filter(lead => 
        !['closed-won', 'closed-lost'].includes(lead.status.value)
      ).length,
      highPriority: leads.filter(lead => lead.priority.value === 'high').length,
      overdue: leads.filter(lead => 
        lead.nextAction.status === 'overdue'
      ).length,
      convertedThisMonth: leads.filter(lead => 
        lead.status.value === 'closed-won' && 
        lead.updatedAt >= monthStart
      ).length,
      conversionRate: 68, // Mock conversion rate
      newToday: leads.filter(lead => lead.createdAt >= todayStart).length
    }
  }

  /**
   * Get filter options for dropdowns
   */
  static async getFilterOptions(): Promise<LeadFilterOptions> {
    await new Promise(resolve => setTimeout(resolve, 100))

    return {
      campaigns: [
        { value: 'health-drive', label: 'Health Insurance Drive', count: 45 },
        { value: 'motor-renewal', label: 'Motor Insurance Renewal', count: 32 },
        { value: 'life-plus', label: 'Life Insurance Plus', count: 28 },
        { value: 'travel', label: 'Travel Insurance', count: 19 }
      ],
      statuses: [
        { value: 'new', label: 'New', count: 24 },
        { value: 'contacted', label: 'Contacted', count: 18 },
        { value: 'in-progress', label: 'In Progress', count: 35 },
        { value: 'quoted', label: 'Quoted', count: 22 },
        { value: 'nurture', label: 'Nurture', count: 15 },
        { value: 'closed-won', label: 'Closed Won', count: 47 },
        { value: 'closed-lost', label: 'Closed Lost', count: 12 }
      ],
      priorities: [
        { value: 'high', label: 'High Priority', count: 18 },
        { value: 'medium', label: 'Medium Priority', count: 67 },
        { value: 'low', label: 'Low Priority', count: 39 }
      ],
      sources: [
        { value: 'website', label: 'Website Form', count: 45 },
        { value: 'referral', label: 'Referral', count: 32 },
        { value: 'social-media', label: 'Social Media', count: 28 },
        { value: 'direct-sales', label: 'Direct Sales', count: 19 }
      ],
      assignees: [
        { value: 'agent-1', label: 'John Anderson', count: 42 },
        { value: 'agent-2', label: 'Sarah Wilson', count: 38 },
        { value: 'agent-3', label: 'Mike Johnson', count: 44 }
      ]
    }
  }

  /**
   * Update lead status
   */
  static async updateLeadStatus(leadId: string, status: string): Promise<Lead | null> {
    await new Promise(resolve => setTimeout(resolve, 200))
    // Mock implementation - in real app, this would update the database
    const lead = mockLeads.find(l => l.id === leadId)
    if (lead) {
      lead.status.value = status as any
      lead.updatedAt = new Date()
    }
    return lead || null
  }

  /**
   * Bulk update leads
   */
  static async bulkUpdateLeads(leadIds: string[], action: string, value: any): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 500))
    // Mock implementation
    return true
  }
}
