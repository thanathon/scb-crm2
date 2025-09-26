'use client'

import { Policy, CustomerProfileResponse } from '@/lib/data/interfaces'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

interface PoliciesTabProps {
  policies: Policy[]
  financialSummary: CustomerProfileResponse['financialSummary']
}

function PolicyCard({ policy }: { policy: Policy }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-700 bg-green-100'
      case 'expired': return 'text-red-700 bg-red-100'
      case 'pending': return 'text-yellow-700 bg-yellow-100'
      case 'cancelled': return 'text-gray-700 bg-gray-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date)
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="text-lg font-semibold text-gray-900">{policy.productName}</h4>
          <p className="text-sm text-gray-600">{policy.policyNumber}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(policy.status)}`}>
          {policy.status.charAt(0).toUpperCase() + policy.status.slice(1)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Premium</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatCurrency(policy.premium.amount)}
            <span className="text-sm text-gray-500 ml-1">/{policy.premium.frequency}</span>
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Coverage</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatCurrency(policy.coverage.amount)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Start Date</p>
          <p className="text-sm font-medium text-gray-900">{formatDate(policy.startDate)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Renewal Date</p>
          <p className="text-sm font-medium text-gray-900">{formatDate(policy.renewalDate)}</p>
        </div>
      </div>

      {policy.claims.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-2">Claims ({policy.claims.length})</p>
          <div className="space-y-2">
            {policy.claims.slice(0, 2).map((claim) => (
              <div key={claim.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{claim.type}</p>
                  <p className="text-xs text-gray-600">{formatDate(claim.dateReported)}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(claim.status)}`}>
                  {claim.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex space-x-2">
        <Button variant="outline" size="sm" className="flex-1">
          <Icon name="eye" className="mr-2" size="sm" />
          View Details
        </Button>
        <Button variant="outline" size="sm" className="flex-1">
          <Icon name="file-invoice" className="mr-2" size="sm" />
          Generate Quote
        </Button>
      </div>
    </div>
  )
}

export default function PoliciesTab({ policies, financialSummary }: PoliciesTabProps) {
  return (
    <div className="space-y-6">
      {/* Financial Summary */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 text-white">
        <h3 className="text-xl font-semibold mb-4">Financial Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <p className="text-purple-200 text-sm">Total Premium Paid</p>
            <p className="text-2xl font-bold">
              ฿{(financialSummary.totalPremiumPaid / 1000).toFixed(1)}K
            </p>
          </div>
          <div>
            <p className="text-purple-200 text-sm">Total Coverage</p>
            <p className="text-2xl font-bold">
              ฿{(financialSummary.totalCoverage / 1000000).toFixed(1)}M
            </p>
          </div>
          <div>
            <p className="text-purple-200 text-sm">Active Policies</p>
            <p className="text-2xl font-bold">{financialSummary.activePolicies}</p>
          </div>
          <div>
            <p className="text-purple-200 text-sm">Pending Claims</p>
            <p className="text-2xl font-bold">{financialSummary.pendingClaims}</p>
          </div>
        </div>
      </div>

      {/* Policies Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Policies ({policies.length})</h3>
          <Button>
            <Icon name="plus" className="mr-2" size="sm" />
            Add Policy
          </Button>
        </div>

        {policies.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {policies.map((policy) => (
              <PolicyCard key={policy.id} policy={policy} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
            <Icon name="shield-halved" className="mx-auto text-gray-400 mb-4" size="xl" />
            <h4 className="text-lg font-medium text-gray-900 mb-2">No Policies Found</h4>
            <p className="text-gray-600 mb-4">This customer doesn't have any policies yet.</p>
            <Button>
              <Icon name="plus" className="mr-2" size="sm" />
              Create First Policy
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
