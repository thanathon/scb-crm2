'use client'

import { Customer } from '@/lib/data/interfaces'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

interface DemographicsCardProps {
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

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function DemographicsCard({ customer }: DemographicsCardProps) {
  const handleEdit = () => {
    console.log('Edit demographics for:', customer.id)
  }

  const formatMaritalStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  const formatGender = (gender: string) => {
    return gender.charAt(0).toUpperCase() + gender.slice(1)
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Demographics</h3>
        <Button variant="ghost" size="icon" onClick={handleEdit}>
          <Icon name="pen" className="text-purple-600" />
        </Button>
      </div>
      
      <div className="space-y-4">
        <InfoField 
          label="Gender" 
          value={formatGender(customer.demographics.gender)} 
        />
        <InfoField 
          label="Marital Status" 
          value={formatMaritalStatus(customer.demographics.maritalStatus)} 
        />
        <InfoField 
          label="Occupation" 
          value={customer.demographics.occupation} 
        />
        <InfoField 
          label="Annual Income" 
          value={formatCurrency(customer.demographics.annualIncome)} 
        />
      </div>
    </div>
  )
}
