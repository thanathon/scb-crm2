'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { Campaign, CampaignFilters, CampaignContextType } from '@/lib/data/campaign-interfaces'
import { mockCampaigns, mockMonthlyCampaigns, mockCampaignFilters } from '@/lib/data/mock-campaign-data'

const CampaignContext = createContext<CampaignContextType | null>(null)

export const useCampaigns = () => {
  const context = useContext(CampaignContext)
  if (!context) {
    throw new Error('useCampaigns must be used within CampaignProvider')
  }
  return context
}

export const CampaignProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<CampaignFilters>({
    status: [],
    type: [],
    priority: [],
    dateRange: {
      start: new Date(),
      end: new Date()
    },
    assignedAgent: [],
    tags: [],
    search: ''
  })
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  // Initialize with mock data
  useEffect(() => {
    const allCampaigns = [...mockCampaigns, ...mockMonthlyCampaigns]
    setCampaigns(allCampaigns)
  }, [])

  const fetchCampaigns = async (newFilters?: CampaignFilters) => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      let filteredCampaigns = [...mockCampaigns, ...mockMonthlyCampaigns]
      
      const currentFilters = newFilters || filters
      
      // Apply filters
      if (currentFilters.status.length > 0) {
        filteredCampaigns = filteredCampaigns.filter(campaign => 
          currentFilters.status.includes(campaign.status)
        )
      }
      
      if (currentFilters.type.length > 0) {
        filteredCampaigns = filteredCampaigns.filter(campaign => 
          currentFilters.type.includes(campaign.type)
        )
      }
      
      if (currentFilters.priority.length > 0) {
        filteredCampaigns = filteredCampaigns.filter(campaign => 
          currentFilters.priority.includes(campaign.priority)
        )
      }
      
      if (currentFilters.search) {
        filteredCampaigns = filteredCampaigns.filter(campaign => 
          campaign.name.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
          campaign.description.toLowerCase().includes(currentFilters.search.toLowerCase())
        )
      }
      
      setCampaigns(filteredCampaigns)
    } catch (err) {
      setError('Failed to fetch campaigns')
    } finally {
      setLoading(false)
    }
  }

  const createCampaign = async (campaignData: Partial<Campaign>) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newCampaign: Campaign = {
        id: Date.now().toString(),
        name: campaignData.name || 'New Campaign',
        description: campaignData.description || '',
        type: campaignData.type || 'product',
        status: campaignData.status || 'draft',
        priority: campaignData.priority || 'medium',
        targetAudience: campaignData.targetAudience || {
          demographics: {
            ageRange: { min: 18, max: 65 },
            gender: ['male', 'female'],
            incomeRange: { min: 20000, max: 100000 },
            location: ['Bangkok']
          },
          customerSegments: [],
          existingCustomers: true,
          newProspects: true
        },
        objectives: campaignData.objectives || {
          primary: '',
          secondary: [],
          kpis: []
        },
        budget: campaignData.budget || {
          allocated: 0,
          spent: 0,
          currency: 'THB'
        },
        timeline: campaignData.timeline || {
          startDate: new Date(),
          endDate: new Date(),
          duration: 30,
          milestones: []
        },
        channels: campaignData.channels || {
          digital: [],
          traditional: [],
          social: []
        },
        content: campaignData.content || {
          title: '',
          description: '',
          images: [],
          videos: [],
          documents: []
        },
        metrics: campaignData.metrics || {
          reach: { total: 0, target: 0, percentage: 0 },
          engagement: { clicks: 0, opens: 0, shares: 0, comments: 0 },
          conversions: { leads: 0, sales: 0, revenue: 0, conversionRate: 0 },
          roi: { investment: 0, return: 0, percentage: 0 },
          performance: { ctr: 0, cpm: 0, cpc: 0, cpa: 0 },
          lastUpdated: new Date()
        },
        createdBy: 'current-user',
        assignedAgents: campaignData.assignedAgents || [],
        createdAt: new Date(),
        updatedAt: new Date(),
        tags: campaignData.tags || []
      }
      
      setCampaigns(prev => [newCampaign, ...prev])
    } catch (err) {
      setError('Failed to create campaign')
    } finally {
      setLoading(false)
    }
  }

  const updateCampaign = async (id: string, updates: Partial<Campaign>) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setCampaigns(prev => prev.map(campaign => 
        campaign.id === id 
          ? { ...campaign, ...updates, updatedAt: new Date() }
          : campaign
      ))
    } catch (err) {
      setError('Failed to update campaign')
    } finally {
      setLoading(false)
    }
  }

  const deleteCampaign = async (id: string) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      setCampaigns(prev => prev.filter(campaign => campaign.id !== id))
    } catch (err) {
      setError('Failed to delete campaign')
    } finally {
      setLoading(false)
    }
  }

  const selectCampaign = (campaign: Campaign) => {
    setSelectedCampaign(campaign)
  }

  const openModal = (campaign: Campaign) => {
    setSelectedCampaign(campaign)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setSelectedCampaign(null)
  }

  const updateFilters = (newFilters: CampaignFilters) => {
    setFilters(newFilters)
    fetchCampaigns(newFilters)
  }

  const value: CampaignContextType = {
    campaigns,
    loading,
    error,
    filters,
    selectedCampaign,
    modalOpen,
    fetchCampaigns,
    createCampaign,
    updateCampaign,
    deleteCampaign,
    selectCampaign,
    openModal,
    closeModal,
    updateFilters
  }

  return (
    <CampaignContext.Provider value={value}>
      {children}
    </CampaignContext.Provider>
  )
}