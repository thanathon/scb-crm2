'use client'

import { CustomerActivity } from '@/lib/data/interfaces'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

interface UpcomingActivitiesCardProps {
  activities: CustomerActivity[]
}

function UpcomingActivityItem({ activity }: { activity: CustomerActivity }) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call': return 'phone'
      case 'email': return 'envelope'
      case 'meeting': return 'users'
      case 'quote': return 'file-invoice'
      case 'claim': return 'shield-halved'
      default: return 'calendar-days'
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'call': return 'text-green-600 bg-green-100'
      case 'email': return 'text-blue-600 bg-blue-100'
      case 'meeting': return 'text-purple-600 bg-purple-100'
      case 'quote': return 'text-orange-600 bg-orange-100'
      case 'claim': return 'text-red-600 bg-red-100'
      default: return 'text-indigo-600 bg-indigo-100'
    }
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffTime = date.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) {
      return 'Today'
    } else if (diffDays === 1) {
      return 'Tomorrow'
    } else if (diffDays < 7) {
      return `In ${diffDays} days`
    } else {
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
        <Icon name={getActivityIcon(activity.type)} size="sm" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-900 truncate">
            {activity.subject}
          </p>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(activity.priority)}`}>
            {activity.priority}
          </span>
        </div>
        <p className="text-sm text-gray-600 truncate">
          {activity.description}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {activity.scheduledAt ? formatDate(activity.scheduledAt) : 'Not scheduled'}
        </p>
      </div>
    </div>
  )
}

export default function UpcomingActivitiesCard({ activities }: UpcomingActivitiesCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Upcoming Activities</h3>
        <Button variant="ghost" size="sm">
          <Icon name="calendar-plus" className="mr-2" size="sm" />
          Schedule
        </Button>
      </div>
      
      <div className="space-y-2">
        {activities.length > 0 ? (
          activities.slice(0, 3).map((activity) => (
            <UpcomingActivityItem key={activity.id} activity={activity} />
          ))
        ) : (
          <div className="text-center py-8">
            <Icon name="calendar-days" className="mx-auto text-gray-400 mb-3" size="lg" />
            <p className="text-gray-600">No upcoming activities</p>
          </div>
        )}
      </div>
      
      {activities.length > 3 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <Button variant="ghost" size="sm" className="w-full">
            View All Scheduled Activities
          </Button>
        </div>
      )}
    </div>
  )
}
