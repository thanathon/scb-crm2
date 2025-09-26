'use client'

import { Icon } from '@/components/ui/Icon'

interface QuickAction {
  id: string
  title: string
  description: string
  icon: string
  gradientFrom: string
  gradientTo: string
  action: () => void
}

export default function QuickActions() {
  const handleAddNewLead = () => {
    // TODO: Navigate to add lead form
    console.log('Add new lead')
  }

  const handleScheduleMeeting = () => {
    // TODO: Navigate to schedule meeting
    console.log('Schedule meeting')
  }

  const handleGenerateQuote = () => {
    // TODO: Navigate to quote generator
    console.log('Generate quote')
  }

  const handleViewReports = () => {
    // TODO: Navigate to reports
    console.log('View reports')
  }

  const quickActions: QuickAction[] = [
    {
      id: 'add-lead',
      title: 'Add New Lead',
      description: 'Manually add a new lead to your pipeline',
      icon: 'plus',
      gradientFrom: 'from-purple-600',
      gradientTo: 'to-purple-800',
      action: handleAddNewLead
    },
    {
      id: 'schedule-meeting',
      title: 'Schedule Meeting',
      description: 'Set up meetings with prospects',
      icon: 'calendar-plus',
      gradientFrom: 'from-blue-600',
      gradientTo: 'to-blue-800',
      action: handleScheduleMeeting
    },
    {
      id: 'generate-quote',
      title: 'Generate Quote',
      description: 'Create insurance quotes for customers',
      icon: 'file-invoice-dollar',
      gradientFrom: 'from-green-600',
      gradientTo: 'to-green-800',
      action: handleGenerateQuote
    },
    {
      id: 'view-reports',
      title: 'View Reports',
      description: 'Access detailed performance analytics',
      icon: 'chart-line',
      gradientFrom: 'from-orange-600',
      gradientTo: 'to-orange-800',
      action: handleViewReports
    }
  ]

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" aria-label="Quick actions">
      {quickActions.map((action) => (
        <button
          key={action.id}
          onClick={action.action}
          className={`
            bg-gradient-to-br ${action.gradientFrom} ${action.gradientTo} 
            rounded-2xl p-6 text-white cursor-pointer 
            hover:shadow-lg hover:scale-105 
            transition-all duration-300 
            text-left group
          `}
          aria-label={action.title}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
              <Icon name={action.icon} className="text-white text-xl" />
            </div>
            <Icon 
              name="arrow-right" 
              className="text-white opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" 
            />
          </div>
          <h4 className="text-lg font-semibold mb-2">{action.title}</h4>
          <p className="text-white text-opacity-90 text-sm">{action.description}</p>
        </button>
      ))}
    </section>
  )
}
