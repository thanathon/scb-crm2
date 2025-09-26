'use client'

import { Icon } from '@/components/ui/Icon'
import { Activity } from '../types/dashboard'

interface RecentActivitiesProps {
  activities: Activity[]
}

interface ActivityItemProps {
  activity: Activity
}

function ActivityItem({ activity }: ActivityItemProps) {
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
    <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-2xl">
      <div className={`w-10 h-10 ${activity.iconBgColor} rounded-2xl flex items-center justify-center flex-shrink-0`}>
        <Icon name={activity.icon} className={activity.iconColor} />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <p className="font-semibold text-gray-900">{activity.title}</p>
          <span className="text-xs text-gray-500">{formatTimeAgo(activity.timestamp)}</span>
        </div>
        <p className="text-sm text-gray-600">{activity.description}</p>
        <div className="flex items-center space-x-4 mt-2">
          {activity.metadata.policyNumber && (
            <span className="text-xs text-gray-500">
              Policy: {activity.metadata.policyNumber}
            </span>
          )}
          {activity.metadata.amount && (
            <span className={`text-xs font-medium ${
              activity.metadata.amount.startsWith('+') ? 'text-green-600' : 'text-gray-600'
            }`}>
              {activity.metadata.amount}
            </span>
          )}
          {activity.metadata.duration && (
            <span className="text-xs text-gray-500">
              Duration: {activity.metadata.duration}
            </span>
          )}
          {activity.metadata.quoteNumber && (
            <span className="text-xs text-gray-500">
              Quote: {activity.metadata.quoteNumber}
            </span>
          )}
          {activity.metadata.source && (
            <span className="text-xs text-gray-500">
              Source: {activity.metadata.source}
            </span>
          )}
          {activity.type === 'call-completed' && (
            <span className="text-xs text-blue-600 font-medium">Next call scheduled</span>
          )}
          {activity.type === 'lead-assigned' && (
            <span className="text-xs text-orange-600 font-medium">High priority</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function RecentActivities({ activities }: RecentActivitiesProps) {
  const handleViewAllActivities = () => {
    // TODO: Navigate to all activities
    console.log('View all activities')
  }

  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
        <button
          onClick={handleViewAllActivities}
          className="text-purple-600 text-sm font-medium hover:text-purple-700 transition-colors"
        >
          View All Activities
        </button>
      </div>

      {/* Activities List */}
      <div className="space-y-4">
        {activities.length > 0 ? (
          activities.map((activity) => (
            <ActivityItem key={activity.id} activity={activity} />
          ))
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="clock" className="text-gray-400 text-2xl" />
            </div>
            <h4 className="text-lg font-medium text-gray-600 mb-2">No recent activities</h4>
            <p className="text-sm text-gray-500">
              Your recent activities will appear here once you start interacting with leads and customers.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
