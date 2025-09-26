'use client'

import { useState } from 'react'
import { CustomerActivity } from '@/lib/data/interfaces'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

interface ActivityTabProps {
  customerId: string
  recentActivities: CustomerActivity[]
  upcomingActivities: CustomerActivity[]
}

function ActivityTimeline({ activities }: { activities: CustomerActivity[] }) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call': return 'phone'
      case 'email': return 'envelope'
      case 'meeting': return 'users'
      case 'quote': return 'file-invoice'
      case 'claim': return 'shield-halved'
      default: return 'clock'
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'call': return 'text-green-600 bg-green-100 border-green-200'
      case 'email': return 'text-blue-600 bg-blue-100 border-blue-200'
      case 'meeting': return 'text-purple-600 bg-purple-100 border-purple-200'
      case 'quote': return 'text-orange-600 bg-orange-100 border-orange-200'
      case 'claim': return 'text-red-600 bg-red-100 border-red-200'
      default: return 'text-gray-600 bg-gray-100 border-gray-200'
    }
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  return (
    <div className="space-y-6">
      {activities.map((activity, index) => (
        <div key={activity.id} className="relative">
          {/* Timeline line */}
          {index < activities.length - 1 && (
            <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200"></div>
          )}
          
          <div className="flex items-start space-x-4">
            <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${getActivityColor(activity.type)}`}>
              <Icon name={getActivityIcon(activity.type)} />
            </div>
            
            <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{activity.subject}</h4>
                  <p className="text-sm text-gray-600">{activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}</p>
                </div>
                <span className="text-sm text-gray-500">
                  {activity.completedAt ? formatDate(activity.completedAt) : formatDate(activity.createdAt)}
                </span>
              </div>
              
              <p className="text-gray-700 mb-4">{activity.description}</p>
              
              {activity.outcome && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-900 mb-1">Outcome:</p>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{activity.outcome}</p>
                </div>
              )}
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <span>Channel: {activity.channel}</span>
                  <span>Priority: {activity.priority}</span>
                  {activity.duration && <span>Duration: {activity.duration}min</span>}
                </div>
                
                {activity.followUpRequired && (
                  <span className="text-orange-600 font-medium">Follow-up required</span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ActivityTab({ customerId, recentActivities, upcomingActivities }: ActivityTabProps) {
  const [activeView, setActiveView] = useState<'recent' | 'upcoming'>('recent')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-900">Activity Timeline</h3>
        <Button>
          <Icon name="plus" className="mr-2" size="sm" />
          Add Activity
        </Button>
      </div>

      {/* View Toggle */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveView('recent')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            activeView === 'recent'
              ? 'bg-white text-purple-700 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Recent Activities ({recentActivities.length})
        </button>
        <button
          onClick={() => setActiveView('upcoming')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            activeView === 'upcoming'
              ? 'bg-white text-purple-700 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Upcoming Activities ({upcomingActivities.length})
        </button>
      </div>

      {/* Activity Content */}
      <div>
        {activeView === 'recent' ? (
          recentActivities.length > 0 ? (
            <ActivityTimeline activities={recentActivities} />
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
              <Icon name="clock" className="mx-auto text-gray-400 mb-4" size="xl" />
              <h4 className="text-lg font-medium text-gray-900 mb-2">No Recent Activities</h4>
              <p className="text-gray-600 mb-4">No activities have been recorded for this customer yet.</p>
              <Button>
                <Icon name="plus" className="mr-2" size="sm" />
                Add First Activity
              </Button>
            </div>
          )
        ) : (
          upcomingActivities.length > 0 ? (
            <ActivityTimeline activities={upcomingActivities} />
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
              <Icon name="calendar-days" className="mx-auto text-gray-400 mb-4" size="xl" />
              <h4 className="text-lg font-medium text-gray-900 mb-2">No Upcoming Activities</h4>
              <p className="text-gray-600 mb-4">No activities are scheduled for this customer.</p>
              <Button>
                <Icon name="calendar-plus" className="mr-2" size="sm" />
                Schedule Activity
              </Button>
            </div>
          )
        )}
      </div>
    </div>
  )
}
