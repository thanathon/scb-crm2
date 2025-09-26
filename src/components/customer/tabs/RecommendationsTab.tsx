'use client'

import { ProductRecommendation } from '@/lib/data/interfaces'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

interface RecommendationsTabProps {
  customerId: string
  recommendations: ProductRecommendation[]
}

function RecommendationCard({ recommendation }: { recommendation: ProductRecommendation }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-700 bg-yellow-100'
      case 'presented': return 'text-blue-700 bg-blue-100'
      case 'accepted': return 'text-green-700 bg-green-100'
      case 'declined': return 'text-red-700 bg-red-100'
      case 'expired': return 'text-gray-700 bg-gray-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-700 bg-green-100'
    if (confidence >= 60) return 'text-yellow-700 bg-yellow-100'
    return 'text-red-700 bg-red-100'
  }

  const formatCurrency = (amount: number | { amount: number; frequency: string; currency: string }) => {
    if (typeof amount === 'object') {
      return new Intl.NumberFormat('th-TH', {
        style: 'currency',
        currency: 'THB',
        minimumFractionDigits: 0,
      }).format(amount.amount)
    }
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
          <h4 className="text-lg font-semibold text-gray-900">{recommendation.productName}</h4>
          <p className="text-sm text-gray-600">{recommendation.productType}</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getConfidenceColor(recommendation.confidence)}`}>
            {recommendation.confidence}% match
          </span>
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(recommendation.status)}`}>
            {recommendation.status.charAt(0).toUpperCase() + recommendation.status.slice(1)}
          </span>
        </div>
      </div>

      <p className="text-gray-700 mb-4">{recommendation.reason}</p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Estimated Premium</p>
          <p className="text-lg font-semibold text-gray-900">
            {formatCurrency(recommendation.estimatedPremium)}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Valid Until</p>
          <p className="text-sm font-medium text-gray-900">
            {formatDate(recommendation.validUntil)}
          </p>
        </div>
      </div>

      {recommendation.benefits && recommendation.benefits.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-900 mb-2">Key Benefits:</p>
          <ul className="space-y-1">
            {recommendation.benefits.slice(0, 3).map((benefit, index) => (
              <li key={index} className="flex items-center text-sm text-gray-700">
                <Icon name="check" className="text-green-600 mr-2" size="sm" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex space-x-2">
        {recommendation.status === 'pending' && (
          <>
            <Button size="sm" className="flex-1">
              <Icon name="paper-plane" className="mr-2" size="sm" />
              Present to Customer
            </Button>
            <Button variant="outline" size="sm">
              <Icon name="eye" className="mr-2" size="sm" />
              Details
            </Button>
          </>
        )}
        {recommendation.status === 'presented' && (
          <>
            <Button variant="outline" size="sm" className="flex-1">
              <Icon name="check" className="mr-2" size="sm" />
              Mark Accepted
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Icon name="x" className="mr-2" size="sm" />
              Mark Declined
            </Button>
          </>
        )}
        {recommendation.status === 'accepted' && (
          <Button size="sm" className="flex-1">
            <Icon name="file-invoice" className="mr-2" size="sm" />
            Generate Quote
          </Button>
        )}
        {(recommendation.status === 'rejected' || recommendation.status === 'expired') && (
          <Button variant="outline" size="sm" className="flex-1">
            <Icon name="refresh" className="mr-2" size="sm" />
            Generate New Recommendation
          </Button>
        )}
      </div>
    </div>
  )
}

export default function RecommendationsTab({ customerId, recommendations }: RecommendationsTabProps) {
  const pendingRecommendations = recommendations.filter(r => r.status === 'pending')
  const presentedRecommendations = recommendations.filter(r => r.status === 'presented')
  const completedRecommendations = recommendations.filter(r => ['accepted', 'rejected', 'expired'].includes(r.status))

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-900">Product Recommendations</h3>
        <Button>
          <Icon name="lightbulb" className="mr-2" size="sm" />
          Generate New Recommendations
        </Button>
      </div>

      {/* Pending Recommendations */}
      {pendingRecommendations.length > 0 && (
        <div>
          <h4 className="text-lg font-medium text-gray-900 mb-4">
            Pending Recommendations ({pendingRecommendations.length})
          </h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pendingRecommendations.map((recommendation) => (
              <RecommendationCard key={recommendation.id} recommendation={recommendation} />
            ))}
          </div>
        </div>
      )}

      {/* Presented Recommendations */}
      {presentedRecommendations.length > 0 && (
        <div>
          <h4 className="text-lg font-medium text-gray-900 mb-4">
            Presented to Customer ({presentedRecommendations.length})
          </h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {presentedRecommendations.map((recommendation) => (
              <RecommendationCard key={recommendation.id} recommendation={recommendation} />
            ))}
          </div>
        </div>
      )}

      {/* Completed Recommendations */}
      {completedRecommendations.length > 0 && (
        <div>
          <h4 className="text-lg font-medium text-gray-900 mb-4">
            Previous Recommendations ({completedRecommendations.length})
          </h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {completedRecommendations.map((recommendation) => (
              <RecommendationCard key={recommendation.id} recommendation={recommendation} />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {recommendations.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <Icon name="lightbulb" className="mx-auto text-gray-400 mb-4" size="xl" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">No Recommendations Yet</h4>
          <p className="text-gray-600 mb-4">
            Generate personalized product recommendations based on this customer's profile and needs.
          </p>
          <Button>
            <Icon name="lightbulb" className="mr-2" size="sm" />
            Generate Recommendations
          </Button>
        </div>
      )}
    </div>
  )
}
