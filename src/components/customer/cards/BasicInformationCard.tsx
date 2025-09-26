'use client'

import { Customer } from '@/lib/data/interfaces'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

interface InfoFieldProps {
  label: string
  value: string
}

function InfoField({ label, value }: InfoFieldProps) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-500">{label}</label>
      <p className="text-gray-900 font-medium">{value}</p>
    </div>
  )
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

function formatAddress(address: Customer['address']): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zipCode}, ${address.country}`
}

interface BasicInformationCardProps {
  customer: Customer
}

export default function BasicInformationCard({ customer }: BasicInformationCardProps) {
  const handleEdit = () => {
    // TODO: Open edit modal
    console.log('Edit basic information for:', customer.id)
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
        <Button variant="ghost" size="icon" onClick={handleEdit}>
          <Icon name="pen" className="text-purple-600" />
        </Button>
      </div>
      
      <div className="space-y-4">
        <InfoField label="Full Name" value={customer.name} />
        <InfoField label="Date of Birth" value={formatDate(customer.dateOfBirth)} />
        <InfoField label="Age" value={`${customer.age} years old`} />
        <InfoField label="Email" value={customer.email} />
        <InfoField label="Phone" value={customer.phone} />
        <InfoField label="Address" value={formatAddress(customer.address)} />
        
        {/* Customer Tags */}
        {customer.tags && customer.tags.length > 0 && (
          <div>
            <label className="text-sm font-medium text-gray-500 mb-2 block">Tags</label>
            <div className="flex flex-wrap gap-2">
              {customer.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {/* Customer Notes */}
        {customer.notes && (
          <div>
            <label className="text-sm font-medium text-gray-500">Notes</label>
            <p className="text-gray-900 text-sm bg-gray-50 p-3 rounded-xl mt-1">
              {customer.notes}
            </p>
          </div>
        )}
        
        {/* Last Contact */}
        {customer.lastContactDate && (
          <div>
            <label className="text-sm font-medium text-gray-500">Last Contact</label>
            <p className="text-gray-900 font-medium">
              {formatDate(customer.lastContactDate)}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
