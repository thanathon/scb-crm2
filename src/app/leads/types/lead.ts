/**
 * Lead Management Types and Interfaces
 * Based on the HTML design specifications
 */

export type LeadStatus = 'new' | 'contacted' | 'in-progress' | 'quoted' | 'nurture' | 'closed-won' | 'closed-lost'
export type LeadPriority = 'high' | 'medium' | 'low'
export type CampaignSource = 'website' | 'referral' | 'social-media' | 'direct-sales' | 'phone' | 'email'

export interface CustomerInfo {
  name: string
  email: string
  phone: string
  age?: number
  location?: string
  avatar?: string
  isExistingCustomer?: boolean
}

export interface Campaign {
  id: string
  name: string
  source: CampaignSource
  type: string
  color: string
  bgColor: string
}

export interface LeadStatusInfo {
  value: LeadStatus
  label: string
  color: string
  bgColor: string
  updatedAt: Date
  updatedBy: string
}

export interface LeadPriorityInfo {
  value: LeadPriority
  label: string
  color: string
  bgColor: string
  score: number // 1-5 rating
}

export interface EstimatedValue {
  amount: number
  currency: string
  category: 'high' | 'medium' | 'low'
  type: 'annual-premium' | 'one-time' | 'monthly'
}

export interface LastActivity {
  type: string
  description: string
  date: Date
  outcome?: string
  duration?: number
}

export interface NextAction {
  type: string
  description: string
  dueDate: Date
  status: 'scheduled' | 'overdue' | 'completed'
  priority: LeadPriority
}

export interface Lead {
  id: string
  customerId?: string
  customerInfo: CustomerInfo
  campaign: Campaign
  status: LeadStatusInfo
  priority: LeadPriorityInfo
  estimatedValue: EstimatedValue
  lastActivity: LastActivity
  nextAction: NextAction
  createdAt: Date
  updatedAt: Date
  assignedTo?: string
  tags?: string[]
  notes?: string
  source: string
  leadScore?: number
}

export interface LeadFilters {
  campaign?: string
  status?: LeadStatus
  priority?: LeadPriority
  dateRange?: {
    start: Date
    end: Date
  }
  assignedTo?: string
  source?: CampaignSource
  search?: string
}

export interface LeadSortConfig {
  field: keyof Lead | 'customerName' | 'campaignName' | 'statusValue' | 'priorityValue' | 'estimatedAmount'
  direction: 'asc' | 'desc'
}

export interface LeadPagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface LeadMetrics {
  totalActive: number
  highPriority: number
  overdue: number
  convertedThisMonth: number
  conversionRate: number
  newToday: number
}

export interface LeadListState {
  leads: Lead[]
  loading: boolean
  error: string | null
  filters: LeadFilters
  selectedLeads: string[]
  pagination: LeadPagination
  sortConfig: LeadSortConfig
  metrics: LeadMetrics
}

export interface BulkAction {
  type: 'assign' | 'status' | 'priority' | 'tag' | 'email' | 'archive' | 'delete'
  label: string
  icon: string
  color: string
  bgColor: string
}

export interface LeadListResponse {
  leads: Lead[]
  pagination: LeadPagination
  metrics: LeadMetrics
}

export interface LeadActivity {
  id: string
  leadId: string
  type: 'call' | 'email' | 'meeting' | 'note' | 'status-change' | 'assignment'
  title: string
  description: string
  date: Date
  userId: string
  userName: string
  metadata?: Record<string, any>
}

export interface LeadNote {
  id: string
  leadId: string
  content: string
  createdAt: Date
  createdBy: string
  createdByName: string
  isPrivate: boolean
}

export interface LeadDocument {
  id: string
  leadId: string
  name: string
  type: string
  size: number
  url: string
  uploadedAt: Date
  uploadedBy: string
  uploadedByName: string
}

// View mode types
export type LeadViewMode = 'list' | 'card' | 'kanban'

// Filter options for dropdowns
export interface FilterOption {
  value: string
  label: string
  count?: number
}

export interface LeadFilterOptions {
  campaigns: FilterOption[]
  statuses: FilterOption[]
  priorities: FilterOption[]
  sources: FilterOption[]
  assignees: FilterOption[]
}
