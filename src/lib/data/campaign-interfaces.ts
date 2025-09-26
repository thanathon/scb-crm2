/**
 * Campaign data interfaces and types
 * This module defines the contracts for campaign data operations
 */

// Campaign Data Model
export interface Campaign {
  id: string
  name: string
  description: string
  type: 'monthly' | 'seasonal' | 'product' | 'retention' | 'acquisition'
  status: 'active' | 'inactive' | 'draft' | 'completed' | 'paused'
  priority: 'high' | 'medium' | 'low'
  targetAudience: {
    demographics: {
      ageRange: { min: number; max: number }
      gender: string[]
      incomeRange: { min: number; max: number }
      location: string[]
    }
    customerSegments: string[]
    existingCustomers: boolean
    newProspects: boolean
  }
  objectives: {
    primary: string
    secondary: string[]
    kpis: string[]
  }
  budget: {
    allocated: number
    spent: number
    currency: string
  }
  timeline: {
    startDate: Date
    endDate: Date
    duration: number // in days
    milestones: CampaignMilestone[]
  }
  channels: {
    digital: string[]
    traditional: string[]
    social: string[]
  }
  content: {
    title: string
    description: string
    images: string[]
    videos: string[]
    documents: string[]
  }
  metrics: CampaignMetrics
  createdBy: string
  assignedAgents: string[]
  createdAt: Date
  updatedAt: Date
  tags: string[]
}

// Campaign Metrics Interface
export interface CampaignMetrics {
  reach: {
    total: number
    target: number
    percentage: number
  }
  engagement: {
    clicks: number
    opens: number
    shares: number
    comments: number
  }
  conversions: {
    leads: number
    sales: number
    revenue: number
    conversionRate: number
  }
  roi: {
    investment: number
    return: number
    percentage: number
  }
  performance: {
    ctr: number // Click-through rate
    cpm: number // Cost per mille
    cpc: number // Cost per click
    cpa: number // Cost per acquisition
  }
  lastUpdated: Date
}

// Campaign Milestone Interface
export interface CampaignMilestone {
  id: string
  name: string
  description: string
  dueDate: Date
  status: 'pending' | 'in-progress' | 'completed' | 'overdue'
  assignedTo: string
  completedAt?: Date
}

// Monthly Campaign Interface (extends Campaign)
export interface MonthlyCampaign extends Campaign {
  month: string
  year: number
  seasonalTheme: string
  specialOffers: CampaignOffer[]
  monthlyGoals: {
    targetLeads: number
    targetSales: number
    targetRevenue: number
  }
}

// Campaign Offer Interface
export interface CampaignOffer {
  id: string
  title: string
  description: string
  discount: {
    type: 'percentage' | 'fixed'
    value: number
  }
  validFrom: Date
  validTo: Date
  terms: string[]
  redemptionCode?: string
}

// Campaign Filter Interface
export interface CampaignFilters {
  status: string[]
  type: string[]
  priority: string[]
  dateRange: {
    start: Date
    end: Date
  }
  assignedAgent: string[]
  tags: string[]
  search: string
}

// Campaign Context Type
export interface CampaignContextType {
  campaigns: Campaign[]
  loading: boolean
  error: string | null
  filters: CampaignFilters
  selectedCampaign: Campaign | null
  modalOpen: boolean
  
  // Actions
  fetchCampaigns: (filters?: CampaignFilters) => Promise<void>
  createCampaign: (campaign: Partial<Campaign>) => Promise<void>
  updateCampaign: (id: string, updates: Partial<Campaign>) => Promise<void>
  deleteCampaign: (id: string) => Promise<void>
  selectCampaign: (campaign: Campaign) => void
  openModal: (campaign: Campaign) => void
  closeModal: () => void
  updateFilters: (filters: CampaignFilters) => void
}
