'use client'

import { Customer, CustomerProfileResponse } from '@/lib/data/interfaces'
import { Icon } from '@/components/ui/Icon'

interface Tab {
  id: string
  label: string
  icon: string
  badge?: number
}

interface CustomerTabsProps {
  activeTab: string
  customer: Customer
  data: CustomerProfileResponse
  onTabChange: (tab: string) => void
}

interface TabButtonProps {
  tab: Tab
  isActive: boolean
  onClick: () => void
}

function TabButton({ tab, isActive, onClick }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors
        ${isActive
          ? 'text-purple-700 border-purple-700 bg-purple-50'
          : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
        }
      `}
      data-testid={`tab-${tab.id}`}
    >
      <Icon name={tab.icon} size="sm" />
      <span>{tab.label}</span>
      {tab.badge !== undefined && tab.badge > 0 && (
        <span className="ml-2 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
          {tab.badge}
        </span>
      )}
    </button>
  )
}

function MobileTabButton({ tab, isActive, onClick }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex-shrink-0 flex items-center space-x-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-colors
        ${isActive
          ? 'text-purple-700 border-b-2 border-purple-700 bg-purple-50'
          : 'text-gray-600 hover:text-gray-900'
        }
      `}
    >
      <Icon name={tab.icon} size="sm" />
      <span>{tab.label}</span>
      {tab.badge !== undefined && tab.badge > 0 && (
        <span className="ml-1 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
          {tab.badge}
        </span>
      )}
    </button>
  )
}

export default function CustomerTabs({ activeTab, customer, data, onTabChange }: CustomerTabsProps) {
  const tabs: Tab[] = [
    { 
      id: 'overview', 
      label: 'Overview', 
      icon: 'user' 
    },
    { 
      id: 'policies', 
      label: 'Policies & Financials', 
      icon: 'shield-halved', 
      badge: data.policies.length 
    },
    { 
      id: 'activity', 
      label: 'Activity Timeline', 
      icon: 'clock' 
    },
    { 
      id: 'recommendations', 
      label: 'Recommendations', 
      icon: 'lightbulb', 
      badge: data.recommendations.length 
    },
    { 
      id: 'contact-log', 
      label: 'Contact Log', 
      icon: 'phone' 
    }
  ]

  return (
    <>
      {/* Desktop Tab Navigation */}
      <div className="hidden md:block border-b border-gray-200 bg-white sticky top-28 lg:top-32 z-30">
        <nav className="flex space-x-0 px-6">
          {tabs.map((tab) => (
            <TabButton
              key={tab.id}
              tab={tab}
              isActive={activeTab === tab.id}
              onClick={() => onTabChange(tab.id)}
            />
          ))}
        </nav>
      </div>

      {/* Mobile Tab Navigation - Horizontal Scroll */}
      <div className="md:hidden border-b border-gray-200 bg-white sticky top-20 z-30" data-testid="mobile-tab-nav">
        <nav className="flex space-x-4 px-4 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <MobileTabButton
              key={tab.id}
              tab={tab}
              isActive={activeTab === tab.id}
              onClick={() => onTabChange(tab.id)}
            />
          ))}
        </nav>
      </div>
    </>
  )
}
