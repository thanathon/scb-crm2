/**
 * Lead Filters and Sorting Section Component
 * Advanced filtering, sorting, and pagination controls
 */

'use client'

import { useState, useEffect } from 'react'
import { Icon } from '@/components/ui/Icon'
import { LeadFilters, LeadSortConfig, LeadPagination, FilterOption } from '../types/lead'
import { LeadService } from '../services/lead-service'

interface LeadFiltersSectionProps {
  filters: LeadFilters
  sortConfig: LeadSortConfig
  pagination: LeadPagination
  onFiltersChange: (filters: LeadFilters) => void
  onSortChange: (sortConfig: LeadSortConfig) => void
  onPageChange: (page: number) => void
}

interface ActiveFilter {
  key: string
  label: string
  value: string
  color: string
  bgColor: string
}

export default function LeadFiltersSection({
  filters,
  sortConfig,
  pagination,
  onFiltersChange,
  onSortChange,
  onPageChange
}: LeadFiltersSectionProps) {
  const [filterOptions, setFilterOptions] = useState<{
    campaigns: FilterOption[]
    statuses: FilterOption[]
    priorities: FilterOption[]
    sources: FilterOption[]
  }>({
    campaigns: [],
    statuses: [],
    priorities: [],
    sources: []
  })

  // Load filter options
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const options = await LeadService.getFilterOptions()
        setFilterOptions(options)
      } catch (error) {
        console.error('Failed to load filter options:', error)
      }
    }
    loadFilterOptions()
  }, [])

  // Handle filter changes
  const handleFilterChange = (key: keyof LeadFilters, value: string) => {
    const newFilters = { ...filters }
    if (value === '') {
      delete newFilters[key]
    } else {
      newFilters[key] = value as any
    }
    onFiltersChange(newFilters)
  }

  // Handle sort change
  const handleSortChange = (field: string) => {
    const newSortConfig: LeadSortConfig = {
      field: field as any,
      direction: sortConfig.field === field && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    }
    onSortChange(newSortConfig)
  }

  // Get active filters
  const getActiveFilters = (): ActiveFilter[] => {
    const activeFilters: ActiveFilter[] = []

    if (filters.campaign) {
      const campaign = filterOptions.campaigns.find(c => c.value === filters.campaign)
      if (campaign) {
        activeFilters.push({
          key: 'campaign',
          label: campaign.label,
          value: filters.campaign,
          color: 'text-purple-700',
          bgColor: 'bg-purple-100'
        })
      }
    }

    if (filters.status) {
      const status = filterOptions.statuses.find(s => s.value === filters.status)
      if (status) {
        activeFilters.push({
          key: 'status',
          label: status.label,
          value: filters.status,
          color: 'text-blue-700',
          bgColor: 'bg-blue-100'
        })
      }
    }

    if (filters.priority) {
      const priority = filterOptions.priorities.find(p => p.value === filters.priority)
      if (priority) {
        activeFilters.push({
          key: 'priority',
          label: priority.label,
          value: filters.priority,
          color: 'text-green-700',
          bgColor: 'bg-green-100'
        })
      }
    }

    return activeFilters
  }

  // Remove active filter
  const removeFilter = (key: string) => {
    const newFilters = { ...filters }
    delete newFilters[key as keyof LeadFilters]
    onFiltersChange(newFilters)
  }

  // Clear all filters
  const clearAllFilters = () => {
    onFiltersChange({})
  }

  const activeFilters = getActiveFilters()

  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Filter Controls */}
        <div className="flex items-center space-x-4">
          {/* Campaign Filter */}
          <div className="relative">
            <select
              value={filters.campaign || ''}
              onChange={(e) => handleFilterChange('campaign', e.target.value)}
              className="appearance-none bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2 pr-10 text-sm focus:outline-none focus:border-purple-600"
            >
              <option value="">All Campaigns</option>
              {filterOptions.campaigns.map((campaign) => (
                <option key={campaign.value} value={campaign.value}>
                  {campaign.label}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={filters.status || ''}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="appearance-none bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2 pr-10 text-sm focus:outline-none focus:border-purple-600"
            >
              <option value="">All Status</option>
              {filterOptions.statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
          </div>

          {/* Priority Filter */}
          <div className="relative">
            <select
              value={filters.priority || ''}
              onChange={(e) => handleFilterChange('priority', e.target.value)}
              className="appearance-none bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2 pr-10 text-sm focus:outline-none focus:border-purple-600"
            >
              <option value="">All Priority</option>
              {filterOptions.priorities.map((priority) => (
                <option key={priority.value} value={priority.value}>
                  {priority.label}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
          </div>

          {/* Date Range Filter */}
          <div className="relative">
            <select className="appearance-none bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2 pr-10 text-sm focus:outline-none focus:border-purple-600">
              <option value="">Date Range</option>
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="custom">Custom Range</option>
            </select>
            <Icon name="chevron-down" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
          </div>
        </div>

        {/* Sort and Action Controls */}
        <div className="flex items-center space-x-4">
          {/* Sort Controls */}
          <div className="flex items-center space-x-2 bg-gray-50 rounded-2xl p-2">
            <button
              onClick={() => handleSortChange('createdAt')}
              className={`px-3 py-1 rounded-xl text-sm font-medium transition-colors ${
                sortConfig.field === 'createdAt' && sortConfig.direction === 'desc'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 hover:bg-white'
              }`}
            >
              Newest First
            </button>
            <button
              onClick={() => handleSortChange('createdAt')}
              className={`px-3 py-1 rounded-xl text-sm transition-colors ${
                sortConfig.field === 'createdAt' && sortConfig.direction === 'asc'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 hover:bg-white'
              }`}
            >
              Oldest First
            </button>
            <button
              onClick={() => handleSortChange('priorityValue')}
              className={`px-3 py-1 rounded-xl text-sm transition-colors ${
                sortConfig.field === 'priorityValue'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 hover:bg-white'
              }`}
            >
              Priority
            </button>
            <button
              onClick={() => handleSortChange('estimatedAmount')}
              className={`px-3 py-1 rounded-xl text-sm transition-colors ${
                sortConfig.field === 'estimatedAmount'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 hover:bg-white'
              }`}
            >
              Value
            </button>
          </div>

          {/* Action Buttons */}
          <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 transition-colors">
            <Icon name="filter" className="mr-2" />
            Advanced Filters
          </button>

          <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 transition-colors">
            <Icon name="arrows-rotate" className="mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* Active Filters and Pagination */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        {/* Active Filters */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Active Filters:</span>
          {activeFilters.length > 0 ? (
            <>
              {activeFilters.map((filter) => (
                <span
                  key={filter.key}
                  className={`px-3 py-1 ${filter.bgColor} ${filter.color} rounded-full text-xs font-medium flex items-center`}
                >
                  {filter.label}
                  <button
                    onClick={() => removeFilter(filter.key)}
                    className="ml-2 hover:opacity-70"
                  >
                    <Icon name="times" className="text-xs" />
                  </button>
                </span>
              ))}
              <button
                onClick={clearAllFilters}
                className="text-purple-600 text-sm font-medium hover:text-purple-700"
              >
                Clear All
              </button>
            </>
          ) : (
            <span className="text-sm text-gray-400">None</span>
          )}
        </div>

        {/* Pagination */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">
            Showing {((pagination.page - 1) * pagination.limit) + 1}-{Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} leads
          </span>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="chevron-left" className="text-xs" />
            </button>
            
            {[...Array(Math.min(5, pagination.totalPages))].map((_, i) => {
              const pageNum = i + 1
              return (
                <button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                    pagination.page === pageNum
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {pageNum}
                </button>
              )
            })}
            
            {pagination.totalPages > 5 && (
              <>
                <span className="px-2 text-gray-400">...</span>
                <button
                  onClick={() => onPageChange(pagination.totalPages)}
                  className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 text-sm"
                >
                  {pagination.totalPages}
                </button>
              </>
            )}
            
            <button
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
              className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon name="chevron-right" className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
