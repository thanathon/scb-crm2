'use client'

import { Customer } from '@/lib/data/interfaces'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

interface PreferencesCardProps {
  customer: Customer
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-500">{label}</label>
      <p className="text-gray-900 font-medium">{value}</p>
    </div>
  )
}

export default function PreferencesCard({ customer }: PreferencesCardProps) {
  const handleEdit = () => {
    console.log('Edit preferences for:', customer.id)
  }

  const formatCommunicationChannel = (channel: string) => {
    return channel.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ')
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Preferences</h3>
        <Button variant="ghost" size="icon" onClick={handleEdit}>
          <Icon name="pen" className="text-purple-600" />
        </Button>
      </div>
      
      <div className="space-y-4">
        <InfoField 
          label="Communication Channel" 
          value={formatCommunicationChannel(customer.preferences.communicationChannel)} 
        />
        <InfoField 
          label="Language" 
          value={customer.preferences.language} 
        />
        <InfoField 
          label="Timezone" 
          value={customer.preferences.timezone} 
        />
      </div>
    </div>
  )
}
