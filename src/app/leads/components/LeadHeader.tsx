/**
 * Lead Management Header Component
 * Header with brand, actions, search, and user profile
 */

'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { useAuth } from '@/contexts/AuthContext'

interface LeadHeaderProps {
  onToggleSidebar?: () => void
  sidebarOpen?: boolean
  onRefresh?: () => void
}

export default function LeadHeader({ onToggleSidebar, sidebarOpen, onRefresh }: LeadHeaderProps) {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [showUserDropdown, setShowUserDropdown] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement search functionality
    console.log('Search query:', searchQuery)
  }

  const handleNewLead = () => {
    // TODO: Open new lead modal
    console.log('New lead clicked')
  }

  const handleImportLeads = () => {
    // TODO: Open import leads modal
    console.log('Import leads clicked')
  }

  const handleExportData = () => {
    // TODO: Open export data modal
    console.log('Export data clicked')
  }

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section - Brand and Actions */}
        <div className="flex items-center space-x-6">
          {/* Mobile Menu Toggle */}
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 text-gray-600 hover:text-purple-600 transition-colors"
            aria-label="Toggle sidebar"
          >
            <Icon name={sidebarOpen ? 'times' : 'bars'} size="lg" />
          </button>

          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center">
              <Icon name="shield-halved" className="text-white text-lg" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900">SCBx Insurance CRM</h1>
              <p className="text-xs text-gray-500">Lead Management</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={handleNewLead}
              className="flex items-center px-4 py-2 bg-purple-100 text-purple-700 rounded-2xl hover:bg-purple-200 transition-colors"
            >
              <Icon name="plus" className="mr-2" />
              New Lead
            </button>
            <button 
              onClick={handleImportLeads}
              className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 transition-colors"
            >
              <Icon name="file-import" className="mr-2" />
              Import Leads
            </button>
            <button 
              onClick={handleExportData}
              className="flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-2xl hover:bg-green-200 transition-colors"
            >
              <Icon name="download" className="mr-2" />
              Export Data
            </button>
          </div>
        </div>

        {/* Right Section - Search, Notifications, Profile */}
        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden sm:block">
            <div className="flex items-center space-x-2 bg-gray-100 rounded-2xl px-4 py-2">
              <Icon name="search" className="text-gray-400" />
              <input
                type="text"
                placeholder="Search leads, customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none w-64 text-sm placeholder-gray-500"
              />
            </div>
          </form>

          {/* Mobile Search Button */}
          <button className="sm:hidden p-2 text-gray-600 hover:text-purple-600 transition-colors">
            <Icon name="search" size="lg" />
          </button>

          {/* Notifications */}
          <button className="relative p-2 text-gray-600 hover:text-purple-600 transition-colors">
            <Icon name="bell" size="lg" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              8
            </span>
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center space-x-3 hover:bg-gray-50 rounded-2xl p-2 transition-colors"
              aria-expanded={showUserDropdown}
              aria-haspopup="true"
            >
              <img
                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg"
                alt="Agent"
                className="w-10 h-10 rounded-2xl"
              />
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-gray-900">
                  {user?.name || 'John Anderson'}
                </p>
                <p className="text-xs text-gray-500">Senior Agent</p>
              </div>
              <Icon name="chevron-down" className="text-gray-400 hidden md:block" />
            </button>

            {/* Dropdown Menu */}
            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-lg border border-gray-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-900">
                    {user?.name || 'John Anderson'}
                  </p>
                  <p className="text-xs text-gray-500">{user?.email || 'john@scbx.com'}</p>
                </div>
                
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2">
                  <Icon name="user" className="text-gray-400" />
                  <span>Profile</span>
                </button>
                
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2">
                  <Icon name="cog" className="text-gray-400" />
                  <span>Settings</span>
                </button>
                
                <div className="border-t border-gray-100 mt-2 pt-2">
                  <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2">
                    <Icon name="sign-out-alt" className="text-red-500" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Action Buttons */}
      <div className="md:hidden border-t border-gray-200 px-6 py-3">
        <div className="flex space-x-3">
          <button 
            onClick={handleNewLead}
            className="flex-1 flex items-center justify-center px-4 py-2 bg-purple-100 text-purple-700 rounded-2xl hover:bg-purple-200 transition-colors text-sm"
          >
            <Icon name="plus" className="mr-2" size="sm" />
            New Lead
          </button>
          <button 
            onClick={handleImportLeads}
            className="flex-1 flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 transition-colors text-sm"
          >
            <Icon name="file-import" className="mr-2" size="sm" />
            Import
          </button>
          <button 
            onClick={handleExportData}
            className="flex-1 flex items-center justify-center px-4 py-2 bg-green-100 text-green-700 rounded-2xl hover:bg-green-200 transition-colors text-sm"
          >
            <Icon name="download" className="mr-2" size="sm" />
            Export
          </button>
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {showUserDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowUserDropdown(false)}
        />
      )}
    </header>
  )
}
