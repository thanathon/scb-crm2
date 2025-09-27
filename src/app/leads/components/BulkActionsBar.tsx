/**
 * Bulk Actions Bar Component
 * Handles bulk operations on selected leads
 */

'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { BulkAction } from '../types/lead'

interface BulkActionsBarProps {
  selectedCount: number
  totalCount: number
  onBulkAction: (action: string, value?: any) => void
  onSelectAll: () => void
  onClearSelection: () => void
}

const bulkActions: BulkAction[] = [
  {
    type: 'assign',
    label: 'Assign to Agent',
    icon: 'user-plus',
    color: 'text-blue-700',
    bgColor: 'bg-blue-100'
  },
  {
    type: 'status',
    label: 'Update Status',
    icon: 'edit',
    color: 'text-green-700',
    bgColor: 'bg-green-100'
  },
  {
    type: 'tag',
    label: 'Add Tags',
    icon: 'tag',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-100'
  },
  {
    type: 'email',
    label: 'Send Email',
    icon: 'envelope',
    color: 'text-purple-700',
    bgColor: 'bg-purple-100'
  },
  {
    type: 'archive',
    label: 'Archive',
    icon: 'archive',
    color: 'text-red-700',
    bgColor: 'bg-red-100'
  }
]

export default function BulkActionsBar({
  selectedCount,
  totalCount,
  onBulkAction,
  onSelectAll,
  onClearSelection
}: BulkActionsBarProps) {
  const [showStatusDropdown, setShowStatusDropdown] = useState(false)
  const [showAssignDropdown, setShowAssignDropdown] = useState(false)

  const handleSelectAllChange = (checked: boolean) => {
    if (checked) {
      onSelectAll()
    } else {
      onClearSelection()
    }
  }

  const handleBulkAction = (action: string, value?: any) => {
    onBulkAction(action, value)
    // Close any open dropdowns
    setShowStatusDropdown(false)
    setShowAssignDropdown(false)
  }

  const statusOptions = [
    { value: 'contacted', label: 'Contacted', color: 'text-blue-700', bgColor: 'bg-blue-100' },
    { value: 'in-progress', label: 'In Progress', color: 'text-yellow-700', bgColor: 'bg-yellow-100' },
    { value: 'quoted', label: 'Quoted', color: 'text-purple-700', bgColor: 'bg-purple-100' },
    { value: 'nurture', label: 'Nurture', color: 'text-gray-700', bgColor: 'bg-gray-100' },
    { value: 'closed-won', label: 'Closed Won', color: 'text-green-700', bgColor: 'bg-green-100' },
    { value: 'closed-lost', label: 'Closed Lost', color: 'text-red-700', bgColor: 'bg-red-100' }
  ]

  const agentOptions = [
    { value: 'agent-1', label: 'John Anderson', avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg' },
    { value: 'agent-2', label: 'Sarah Wilson', avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg' },
    { value: 'agent-3', label: 'Mike Johnson', avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-4.jpg' }
  ]

  return (
    <section className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between">
        {/* Selection Controls */}
        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={selectedCount === totalCount && totalCount > 0}
              onChange={(e) => handleSelectAllChange(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-600"
            />
            <span className="text-sm text-gray-600">
              Select All ({totalCount})
            </span>
          </label>
          <span className="text-sm text-gray-500">
            {selectedCount} leads selected
          </span>
        </div>

        {/* Bulk Action Buttons */}
        <div className="flex items-center space-x-2">
          {/* Assign to Agent */}
          <div className="relative">
            <button
              onClick={() => setShowAssignDropdown(!showAssignDropdown)}
              className="flex items-center px-3 py-2 bg-blue-100 text-blue-700 rounded-xl text-sm hover:bg-blue-200 transition-colors"
            >
              <Icon name="user-plus" className="mr-2" />
              Assign to Agent
              <Icon name="chevron-down" className="ml-2 text-xs" />
            </button>

            {/* Assign Dropdown */}
            {showAssignDropdown && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-lg border border-gray-200 py-2 z-50">
                {agentOptions.map((agent) => (
                  <button
                    key={agent.value}
                    onClick={() => handleBulkAction('assign', agent.value)}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-3"
                  >
                    <img
                      src={agent.avatar}
                      alt={agent.label}
                      className="w-6 h-6 rounded-full"
                    />
                    <span>{agent.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Update Status */}
          <div className="relative">
            <button
              onClick={() => setShowStatusDropdown(!showStatusDropdown)}
              className="flex items-center px-3 py-2 bg-green-100 text-green-700 rounded-xl text-sm hover:bg-green-200 transition-colors"
            >
              <Icon name="edit" className="mr-2" />
              Update Status
              <Icon name="chevron-down" className="ml-2 text-xs" />
            </button>

            {/* Status Dropdown */}
            {showStatusDropdown && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-lg border border-gray-200 py-2 z-50">
                {statusOptions.map((status) => (
                  <button
                    key={status.value}
                    onClick={() => handleBulkAction('status', status.value)}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-3"
                  >
                    <span className={`px-2 py-1 ${status.bgColor} ${status.color} rounded-full text-xs font-medium`}>
                      {status.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Other Bulk Actions */}
          {bulkActions.slice(2).map((action) => (
            <button
              key={action.type}
              onClick={() => handleBulkAction(action.type)}
              className={`flex items-center px-3 py-2 ${action.bgColor} ${action.color} rounded-xl text-sm hover:opacity-80 transition-opacity`}
            >
              <Icon name={action.icon} className="mr-2" />
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(showStatusDropdown || showAssignDropdown) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowStatusDropdown(false)
            setShowAssignDropdown(false)
          }}
        />
      )}
    </section>
  )
}
