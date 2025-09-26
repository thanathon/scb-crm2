'use client'

import { useState } from 'react'
import { CustomerActivity } from '@/lib/data/interfaces'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

interface ContactLogTabProps {
  customerId: string
  activities: CustomerActivity[]
}

function ContactLogItem({ activity }: { activity: CustomerActivity }) {
  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'phone': return 'phone'
      case 'email': return 'envelope'
      case 'sms': return 'message'
      case 'whatsapp': return 'message'
      case 'in_person': return 'users'
      case 'video_call': return 'video'
      default: return 'phone'
    }
  }

  const getChannelColor = (channel: string) => {
    switch (channel) {
      case 'phone': return 'text-green-600 bg-green-100'
      case 'email': return 'text-blue-600 bg-blue-100'
      case 'sms': return 'text-purple-600 bg-purple-100'
      case 'whatsapp': return 'text-green-600 bg-green-100'
      case 'in_person': return 'text-orange-600 bg-orange-100'
      case 'video_call': return 'text-indigo-600 bg-indigo-100'
      default: return 'text-gray-600 bg-gray-100'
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

  const formatDuration = (duration?: number) => {
    if (!duration) return 'N/A'
    if (duration < 60) return `${duration}m`
    const hours = Math.floor(duration / 60)
    const minutes = duration % 60
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getChannelColor(activity.channel)}`}>
            <Icon name={getChannelIcon(activity.channel)} />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-gray-900">{activity.subject}</h4>
            <p className="text-sm text-gray-600 capitalize">
              {activity.channel.replace('_', ' ')} • {activity.type}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">
            {activity.completedAt ? formatDate(activity.completedAt) : formatDate(activity.createdAt)}
          </p>
          <p className="text-xs text-gray-500">
            Duration: {formatDuration(activity.duration)}
          </p>
        </div>
      </div>

      <p className="text-gray-700 mb-4">{activity.description}</p>

      {activity.outcome && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-900 mb-2">Outcome:</p>
          <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{activity.outcome}</p>
        </div>
      )}

      {activity.participants && activity.participants.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-900 mb-2">Participants:</p>
          <div className="flex flex-wrap gap-2">
            {activity.participants.map((participant, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
              >
                {participant}
              </span>
            ))}
          </div>
        </div>
      )}

      {activity.followUpRequired && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center text-orange-600">
            <Icon name="exclamation-triangle" className="mr-2" size="sm" />
            <span className="text-sm font-medium">Follow-up required</span>
          </div>
          {activity.followUpDate && (
            <span className="text-sm text-gray-600">
              Due: {formatDate(activity.followUpDate)}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default function ContactLogTab({ customerId, activities }: ContactLogTabProps) {
  const [filter, setFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'date' | 'channel'>('date')

  // Filter activities to only show contact-related ones
  const contactActivities = activities.filter(activity => 
    ['call', 'email', 'meeting', 'sms', 'whatsapp', 'video_call'].includes(activity.type) ||
    ['phone', 'email', 'sms', 'whatsapp', 'in_person', 'video_call'].includes(activity.channel)
  )

  const filteredActivities = contactActivities.filter(activity => {
    if (filter === 'all') return true
    return activity.channel === filter || activity.type === filter
  })

  const sortedActivities = [...filteredActivities].sort((a, b) => {
    if (sortBy === 'date') {
      const dateA = a.completedAt || a.createdAt
      const dateB = b.completedAt || b.createdAt
      return dateB.getTime() - dateA.getTime()
    } else {
      return a.channel.localeCompare(b.channel)
    }
  })

  const channels = [...new Set(contactActivities.map(a => a.channel))]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-900">Contact Log</h3>
        <Button>
          <Icon name="plus" className="mr-2" size="sm" />
          Log Contact
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mr-2">Filter by:</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Contacts</option>
              {channels.map(channel => (
                <option key={channel} value={channel}>
                  {channel.charAt(0).toUpperCase() + channel.slice(1).replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mr-2">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'channel')}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="date">Date</option>
              <option value="channel">Channel</option>
            </select>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          {sortedActivities.length} contact{sortedActivities.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Contact Log */}
      <div className="space-y-4">
        {sortedActivities.length > 0 ? (
          sortedActivities.map((activity) => (
            <ContactLogItem key={activity.id} activity={activity} />
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
            <Icon name="phone" className="mx-auto text-gray-400 mb-4" size="xl" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">No Contact History</h4>
            <p className="text-gray-600 mb-4">
              {filter === 'all' 
                ? "No contact activities have been logged for this customer yet."
                : `No ${filter.replace('_', ' ')} contacts found.`
              }
            </p>
            <Button>
              <Icon name="plus" className="mr-2" size="sm" />
              Log First Contact
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
