'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { ActivityAlert, AlertAction } from '../types/dashboard'

interface ActivityAlertsProps {
  alerts: ActivityAlert[]
}

interface AlertCardProps {
  alert: ActivityAlert
  onAction: (alertId: string, actionId: string) => void
}

function AlertCard({ alert, onAction }: AlertCardProps) {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'renewal': return 'clock'
      case 'birthday': return 'birthday-cake'
      case 'followup': return 'phone'
      case 'documentation': return 'exclamation-triangle'
      default: return 'bell'
    }
  }

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours < 1) return 'Just now'
    if (hours === 1) return '1 hour ago'
    if (hours < 24) return `${hours} hours ago`
    
    const days = Math.floor(hours / 24)
    if (days === 1) return '1 day ago'
    return `${days} days ago`
  }

  return (
    <div className={`flex items-center justify-between p-4 ${alert.bgColor} border ${alert.borderColor} rounded-2xl`}>
      <div className="flex items-center space-x-4">
        <div className={`w-10 h-10 ${alert.iconBgColor} rounded-2xl flex items-center justify-center`}>
          <Icon name={getAlertIcon(alert.type)} className={alert.iconColor} />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900">{alert.title}</h4>
          <p className="text-sm text-gray-600">{alert.description}</p>
          <div className="flex items-center space-x-4 mt-1">
            {alert.metadata.policyNumber && (
              <span className="text-xs text-gray-400">
                Policy: {alert.metadata.policyNumber}
              </span>
            )}
            {alert.metadata.premium && (
              <span className="text-xs text-gray-400">
                Premium: {alert.metadata.premium}
              </span>
            )}
            {alert.metadata.lastContact && (
              <span className="text-xs text-gray-400">
                Last contact: {alert.metadata.lastContact}
              </span>
            )}
            {alert.metadata.daysRemaining && (
              <span className="text-xs text-gray-400">
                Days pending: {alert.metadata.daysRemaining}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex space-x-2">
        {alert.actions.map((action) => (
          <button
            key={action.id}
            onClick={() => onAction(alert.id, action.id)}
            className={`
              px-3 py-2 rounded-xl text-sm font-medium transition-colors
              ${action.type === 'primary' 
                ? `${action.bgColor} ${action.textColor}` 
                : `${action.bgColor} ${action.textColor} border ${action.borderColor}`
              }
            `}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function ActivityAlerts({ alerts }: ActivityAlertsProps) {
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all')

  const handleAction = (alertId: string, actionId: string) => {
    // TODO: Implement alert actions
    console.log('Alert action:', { alertId, actionId })
  }

  const handleMarkAllRead = () => {
    // TODO: Implement mark all read
    console.log('Mark all alerts as read')
  }

  const handleFilterChange = (newFilter: 'all' | 'high' | 'medium' | 'low') => {
    setFilter(newFilter)
  }

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.priority === filter)

  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Today's Activity Alerts</h3>
        <div className="flex space-x-2">
          <button
            onClick={handleMarkAllRead}
            className="px-4 py-2 bg-purple-600 text-white rounded-2xl text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            Mark All Read
          </button>
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => handleFilterChange(e.target.value as any)}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-2xl text-sm font-medium border-none outline-none appearance-none pr-8"
            >
              <option value="all">All Alerts</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
            <Icon 
              name="chevron-down" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" 
              size="sm"
            />
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onAction={handleAction}
            />
          ))
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="check-circle" className="text-gray-400 text-2xl" />
            </div>
            <h4 className="text-lg font-medium text-gray-600 mb-2">No alerts found</h4>
            <p className="text-sm text-gray-500">
              {filter === 'all' 
                ? "You're all caught up! No pending alerts at the moment."
                : `No ${filter} priority alerts found.`
              }
            </p>
          </div>
        )}
      </div>

      {/* Alert Summary */}
      {alerts.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>Total alerts: {alerts.length}</span>
            <div className="flex space-x-4">
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-red-500 rounded-full" />
                <span>High: {alerts.filter(a => a.priority === 'high').length}</span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                <span>Medium: {alerts.filter(a => a.priority === 'medium').length}</span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>Low: {alerts.filter(a => a.priority === 'low').length}</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
