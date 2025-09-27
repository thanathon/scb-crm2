/**
 * Lead Management Hook
 * Manages lead state, filtering, sorting, and pagination
 */

'use client'

import { useState, useEffect, useCallback } from 'react'
import { LeadService } from '../services/lead-service'
import { 
  LeadListState, 
  LeadFilters, 
  LeadSortConfig, 
  LeadPagination,
  Lead 
} from '../types/lead'

const initialState: LeadListState = {
  leads: [],
  loading: true,
  error: null,
  filters: {},
  selectedLeads: [],
  pagination: {
    page: 1,
    limit: 25,
    total: 0,
    totalPages: 0
  },
  sortConfig: {
    field: 'createdAt',
    direction: 'desc'
  },
  metrics: {
    totalActive: 0,
    highPriority: 0,
    overdue: 0,
    convertedThisMonth: 0,
    conversionRate: 0,
    newToday: 0
  }
}

export function useLeadManagement() {
  const [state, setState] = useState<LeadListState>(initialState)

  // Load leads data
  const loadLeads = useCallback(async (
    filters: LeadFilters = state.filters,
    sortConfig: LeadSortConfig = state.sortConfig,
    page: number = state.pagination.page
  ) => {
    setState(prev => ({ ...prev, loading: true, error: null }))
    
    try {
      const response = await LeadService.getLeads(
        filters,
        sortConfig,
        { ...state.pagination, page }
      )
      
      setState(prev => ({
        ...prev,
        leads: response.leads,
        pagination: response.pagination,
        metrics: response.metrics,
        loading: false,
        filters,
        sortConfig: { ...sortConfig }
      }))
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to load leads',
        loading: false
      }))
    }
  }, [state.filters, state.sortConfig, state.pagination])

  // Initial load
  useEffect(() => {
    loadLeads()
  }, []) // Only run on mount

  // Handle filter changes
  const handleFiltersChange = useCallback((newFilters: LeadFilters) => {
    const updatedPagination = { ...state.pagination, page: 1 } // Reset to first page
    setState(prev => ({ 
      ...prev, 
      filters: newFilters,
      pagination: updatedPagination
    }))
    loadLeads(newFilters, state.sortConfig, 1)
  }, [state.sortConfig, state.pagination, loadLeads])

  // Handle sort changes
  const handleSortChange = useCallback((sortConfig: LeadSortConfig) => {
    setState(prev => ({ ...prev, sortConfig }))
    loadLeads(state.filters, sortConfig, state.pagination.page)
  }, [state.filters, state.pagination.page, loadLeads])

  // Handle pagination changes
  const handlePageChange = useCallback((page: number) => {
    const updatedPagination = { ...state.pagination, page }
    setState(prev => ({ ...prev, pagination: updatedPagination }))
    loadLeads(state.filters, state.sortConfig, page)
  }, [state.filters, state.sortConfig, loadLeads])

  // Handle lead selection
  const handleLeadSelection = useCallback((leadIds: string[]) => {
    setState(prev => ({ ...prev, selectedLeads: leadIds }))
  }, [])

  // Handle select all
  const handleSelectAll = useCallback(() => {
    setState(prev => ({ 
      ...prev, 
      selectedLeads: prev.leads.map(lead => lead.id) 
    }))
  }, [])

  // Handle clear selection
  const handleClearSelection = useCallback(() => {
    setState(prev => ({ ...prev, selectedLeads: [] }))
  }, [])

  // Handle bulk actions
  const handleBulkAction = useCallback(async (action: string, value?: any) => {
    if (state.selectedLeads.length === 0) return

    try {
      setState(prev => ({ ...prev, loading: true }))
      
      await LeadService.bulkUpdateLeads(state.selectedLeads, action, value)
      
      // Reload leads after bulk action
      await loadLeads()
      
      // Clear selection
      setState(prev => ({ ...prev, selectedLeads: [] }))
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Bulk action failed',
        loading: false
      }))
    }
  }, [state.selectedLeads, loadLeads])

  // Handle refresh
  const handleRefresh = useCallback(() => {
    loadLeads()
  }, [loadLeads])

  // Handle individual lead update
  const handleLeadUpdate = useCallback(async (leadId: string, updates: Partial<Lead>) => {
    try {
      // Optimistically update the lead in state
      setState(prev => ({
        ...prev,
        leads: prev.leads.map(lead => 
          lead.id === leadId ? { ...lead, ...updates } : lead
        )
      }))

      // TODO: Call API to update lead
      // await LeadService.updateLead(leadId, updates)
    } catch (error) {
      // Revert optimistic update on error
      await loadLeads()
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to update lead'
      }))
    }
  }, [loadLeads])

  // Clear error
  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }))
  }, [])

  return {
    // State
    leads: state.leads,
    loading: state.loading,
    error: state.error,
    filters: state.filters,
    selectedLeads: state.selectedLeads,
    pagination: state.pagination,
    sortConfig: state.sortConfig,
    metrics: state.metrics,

    // Actions
    handleFiltersChange,
    handleSortChange,
    handlePageChange,
    handleLeadSelection,
    handleSelectAll,
    handleClearSelection,
    handleBulkAction,
    handleRefresh,
    handleLeadUpdate,
    clearError,

    // Computed values
    hasSelection: state.selectedLeads.length > 0,
    isAllSelected: state.selectedLeads.length === state.leads.length && state.leads.length > 0,
    selectedCount: state.selectedLeads.length,
    totalCount: state.leads.length
  }
}
