'use client'

import { CustomerActivity } from '@/lib/data/interfaces'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

interface RecentActivitiesCardProps {
  activities: CustomerActivity[]
}

function ActivityItem({ activity }: { activity: CustomerActivity }) {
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
      case 'call': return 'text-green-600 bg-green-100'
      case 'email': return 'text-blue-600 bg-blue-100'
      case 'meeting': return 'text-purple-600 bg-purple-100'
      case 'quote': return 'text-orange-600 bg-orange-100'
      case 'claim': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  return (
    <div className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
        <Icon name={getActivityIcon(activity.type)} size="sm" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">
          {activity.subject}
        </p>
        <p className="text-sm text-gray-600 truncate">
          {activity.description}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {activity.completedAt ? formatDate(activity.completedAt) : formatDate(activity.createdAt)}
        </p>
      </div>
    </div>
  )
}

export default function RecentActivitiesCard({ activities }: RecentActivitiesCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
        <Button variant="ghost" size="sm">
          <Icon name="plus" className="mr-2" size="sm" />
          Add Activity
        </Button>
      </div>
      
      <div className="space-y-2">
        {activities.length > 0 ? (
          activities.slice(0, 5).map((activity) => (
            <ActivityItem key={activity.id} activity={activity} />
          ))
        ) : (
          <div className="text-center py-8">
            <Icon name="clock" className="mx-auto text-gray-400 mb-3" size="lg" />
            <p className="text-gray-600">No recent activities</p>
          </div>
        )}
      </div>
      
      {activities.length > 5 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <Button variant="ghost" size="sm" className="w-full">
            View All Activities
          </Button>
        </div>
      )}
    </div>
  )
}
