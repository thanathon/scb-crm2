/**
 * Lead Metrics Cards Component
 * Displays key lead metrics in gradient cards
 */

'use client'

import { Icon } from '@/components/ui/Icon'
import { LeadMetrics } from '../types/lead'

interface LeadMetricsCardsProps {
  metrics: LeadMetrics
  loading?: boolean
}

interface MetricCard {
  id: string
  title: string
  value: number
  subtitle: string
  icon: string
  iconBg: string
  iconColor: string
  gradientFrom: string
  gradientTo: string
  borderColor: string
  badge?: {
    text: string
    color: string
  }
}

export default function LeadMetricsCards({ metrics, loading = false }: LeadMetricsCardsProps) {
  const metricCards: MetricCard[] = [
    {
      id: 'total-active',
      title: 'Total Active Leads',
      value: metrics.totalActive,
      subtitle: 'Active leads in pipeline',
      icon: 'inbox',
      iconBg: 'bg-blue-600',
      iconColor: 'text-white',
      gradientFrom: 'from-blue-50',
      gradientTo: 'to-blue-100',
      borderColor: 'border-blue-200',
      badge: {
        text: `+${metrics.newToday} today`,
        color: 'text-blue-600'
      }
    },
    {
      id: 'high-priority',
      title: 'Urgent Follow-ups',
      value: metrics.highPriority,
      subtitle: 'High priority leads',
      icon: 'star',
      iconBg: 'bg-green-600',
      iconColor: 'text-white',
      gradientFrom: 'from-green-50',
      gradientTo: 'to-green-100',
      borderColor: 'border-green-200',
      badge: {
        text: 'High Priority',
        color: 'text-green-600'
      }
    },
    {
      id: 'overdue',
      title: 'Pending Actions',
      value: metrics.overdue,
      subtitle: 'Overdue tasks',
      icon: 'clock',
      iconBg: 'bg-yellow-600',
      iconColor: 'text-white',
      gradientFrom: 'from-yellow-50',
      gradientTo: 'to-yellow-100',
      borderColor: 'border-yellow-200',
      badge: {
        text: 'Overdue',
        color: 'text-yellow-600'
      }
    },
    {
      id: 'converted',
      title: 'Converted This Month',
      value: metrics.convertedThisMonth,
      subtitle: 'Successfully closed leads',
      icon: 'chart-line',
      iconBg: 'bg-purple-600',
      iconColor: 'text-white',
      gradientFrom: 'from-purple-50',
      gradientTo: 'to-purple-100',
      borderColor: 'border-purple-200',
      badge: {
        text: `${metrics.conversionRate}% rate`,
        color: 'text-purple-600'
      }
    }
  ]

  if (loading) {
    return (
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="h-8 bg-gray-200 rounded w-32 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-64 animate-pulse"></div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="h-10 bg-gray-200 rounded-2xl w-32 animate-pulse"></div>
            <div className="h-10 bg-gray-200 rounded-2xl w-24 animate-pulse"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-4 border border-gray-200 animate-pulse">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-gray-300 rounded-xl"></div>
                <div className="h-4 bg-gray-300 rounded w-16"></div>
              </div>
              <div className="h-8 bg-gray-300 rounded w-12 mb-1"></div>
              <div className="h-4 bg-gray-300 rounded w-24"></div>
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Lead Inbox</h2>
          <p className="text-gray-600">Manage and track all your assigned leads with advanced filtering and sorting options</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-50 rounded-2xl p-2">
            <button className="px-4 py-2 bg-white text-gray-700 rounded-xl shadow-sm font-medium">
              List View
            </button>
            <button className="px-4 py-2 text-gray-600 hover:bg-white rounded-xl transition-colors">
              Card View
            </button>
            <button className="px-4 py-2 text-gray-600 hover:bg-white rounded-xl transition-colors">
              Kanban
            </button>
          </div>
          <button className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-2xl hover:bg-purple-700 transition-colors">
            <Icon name="robot" className="mr-2" />
            Auto Assign
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {metricCards.map((card) => (
          <div
            key={card.id}
            className={`bg-gradient-to-br ${card.gradientFrom} ${card.gradientTo} rounded-2xl p-4 border ${card.borderColor} hover:shadow-md transition-shadow cursor-pointer`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`w-10 h-10 ${card.iconBg} rounded-xl flex items-center justify-center`}>
                <Icon name={card.icon} className={card.iconColor} />
              </div>
              {card.badge && (
                <span className={`text-sm font-semibold ${card.badge.color}`}>
                  {card.badge.text}
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {card.value.toLocaleString()}
            </h3>
            <p className={`text-sm font-medium ${card.badge?.color || 'text-gray-700'}`}>
              {card.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
