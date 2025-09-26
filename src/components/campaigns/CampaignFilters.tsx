'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { useCampaigns } from '@/contexts/CampaignContext'
import { mockCampaignFilters } from '@/lib/data/mock-campaign-data'

export const CampaignFilters: React.FC = () => {
  const { filters, updateFilters } = useCampaigns()
  const [isOpen, setIsOpen] = useState(false)
  const [localFilters, setLocalFilters] = useState(filters)

  const handleFilterChange = (key: keyof typeof filters, value: any) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleApplyFilters = () => {
    updateFilters(localFilters)
    setIsOpen(false)
  }

  const handleClearFilters = () => {
    const clearedFilters = {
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
    }
    setLocalFilters(clearedFilters)
    updateFilters(clearedFilters)
    setIsOpen(false)
  }

  const activeFiltersCount = [
    ...filters.status,
    ...filters.type,
    ...filters.priority,
    ...filters.assignedAgent,
    ...filters.tags,
    filters.search
  ].filter(Boolean).length

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Search */}
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Icon name="search" className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search campaigns..."
                value={localFilters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Filter Button */}
          <div className="ml-4 flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center space-x-2"
            >
              <Icon name="filter" className="h-4 w-4" />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-blue-600 rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </Button>

            <Button
              variant="outline"
              onClick={handleApplyFilters}
              className="flex items-center space-x-2"
            >
              <Icon name="check" className="h-4 w-4" />
              <span>Apply</span>
            </Button>
          </div>
        </div>

        {/* Filter Panel */}
        {isOpen && (
          <div className="border-t border-gray-200 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <div className="space-y-2">
                  {mockCampaignFilters.status.map((status) => (
                    <label key={status} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={localFilters.status.includes(status)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleFilterChange('status', [...localFilters.status, status])
                          } else {
                            handleFilterChange('status', localFilters.status.filter(s => s !== status))
                          }
                        }}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700 capitalize">{status}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <div className="space-y-2">
                  {mockCampaignFilters.type.map((type) => (
                    <label key={type} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={localFilters.type.includes(type)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleFilterChange('type', [...localFilters.type, type])
                          } else {
                            handleFilterChange('type', localFilters.type.filter(t => t !== type))
                          }
                        }}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700 capitalize">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Priority Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <div className="space-y-2">
                  {mockCampaignFilters.priority.map((priority) => (
                    <label key={priority} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={localFilters.priority.includes(priority)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleFilterChange('priority', [...localFilters.priority, priority])
                          } else {
                            handleFilterChange('priority', localFilters.priority.filter(p => p !== priority))
                          }
                        }}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700 capitalize">{priority}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Tags Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="space-y-2">
                  {mockCampaignFilters.tags.map((tag) => (
                    <label key={tag} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={localFilters.tags.includes(tag)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleFilterChange('tags', [...localFilters.tags, tag])
                          } else {
                            handleFilterChange('tags', localFilters.tags.filter(t => t !== tag))
                          }
                        }}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{tag}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="mt-6 flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={handleClearFilters}
              >
                Clear All
              </Button>
              <Button
                onClick={handleApplyFilters}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
