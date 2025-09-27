/**
 * Lead Management Sidebar Component
 * Navigation sidebar with lead conversion metrics
 */

'use client'

import { useRouter } from 'next/navigation'
import { Icon } from '@/components/ui/Icon'
import { LeadMetrics } from '../types/lead'

interface NavigationItem {
  id: string
  label: string
  icon: string
  href: string
  active?: boolean
  badge?: {
    count: number
    color: string
    bgColor: string
  }
}

interface LeadSidebarProps {
  isOpen: boolean
  onClose?: () => void
  metrics: LeadMetrics
}

const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'chart-line',
    href: '/dashboard'
  },
  {
    id: 'leads',
    label: 'Leads',
    icon: 'users',
    href: '/leads',
    active: true,
    badge: {
      count: 124,
      color: 'text-purple-700',
      bgColor: 'bg-purple-100'
    }
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: 'user-tie',
    href: '/customers'
  },
  {
    id: 'policies',
    label: 'Policies',
    icon: 'clipboard-list',
    href: '/policies'
  },
  {
    id: 'campaigns',
    label: 'Campaigns',
    icon: 'bullhorn',
    href: '/campaigns'
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'chart-bar',
    href: '/reports'
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'cog',
    href: '/settings'
  }
]

export default function LeadSidebar({ isOpen, onClose, metrics }: LeadSidebarProps) {
  const router = useRouter()

  const handleNavClick = (href: string) => {
    router.push(href)
    if (onClose) {
      onClose()
    }
  }

  // Calculate conversion rate and progress
  const conversionRate = metrics.conversionRate || 68
  const convertedCount = metrics.convertedThisMonth || 47
  const totalLeads = metrics.totalActive + convertedCount || 69

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 lg:top-16 left-0 z-50 lg:z-auto
          w-64 h-screen lg:h-[calc(100vh-4rem)]
          bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-y-auto
        `}
      >
        {/* Mobile Close Button */}
        <div className="lg:hidden flex justify-end p-4">
          <button
            onClick={onClose}
            className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            aria-label="Close sidebar"
          >
            <Icon name="times" size="lg" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.href)}
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-colors text-left
                ${item.active
                  ? 'bg-purple-50 text-purple-700'
                  : 'text-gray-600 hover:bg-gray-50'
                }
              `}
            >
              <Icon name={item.icon} />
              <span className="font-medium">{item.label}</span>
              {item.badge && (
                <span
                  className={`
                    ml-auto px-2 py-1 text-xs rounded-full font-medium
                    ${item.badge.bgColor} ${item.badge.color}
                  `}
                >
                  {item.badge.count}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Lead Conversion Widget */}
        <div className="p-4 mt-8">
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-4 text-white">
            <h3 className="font-semibold mb-2">Lead Conversion</h3>
            
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm opacity-90">This Month</span>
              <span className="text-sm font-semibold">{conversionRate}%</span>
            </div>
            
            <div className="w-full bg-purple-400 rounded-full h-2 mb-3">
              <div
                className="bg-white h-2 rounded-full transition-all duration-500"
                style={{ width: `${conversionRate}%` }}
              />
            </div>
            
            <p className="text-xs opacity-90">
              {convertedCount}/{totalLeads} leads converted
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="p-4 mt-4 border-t border-gray-200">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-2">Need help?</p>
            <button className="text-purple-600 text-sm font-medium hover:text-purple-700 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
