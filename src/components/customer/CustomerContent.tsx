'use client'

import { Customer, CustomerProfileResponse } from '@/lib/data/interfaces'
import OverviewTab from './tabs/OverviewTab'
import PoliciesTab from './tabs/PoliciesTab'
import ActivityTab from './tabs/ActivityTab'
import RecommendationsTab from './tabs/RecommendationsTab'
import ContactLogTab from './tabs/ContactLogTab'

interface CustomerContentProps {
  activeTab: string
  customer: Customer
  data: CustomerProfileResponse
}

export default function CustomerContent({ activeTab, customer, data }: CustomerContentProps) {
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div data-testid="overview-content">
            <OverviewTab customer={customer} data={data} />
          </div>
        )
      case 'policies':
        return (
          <div data-testid="policies-content">
            <PoliciesTab policies={data.policies} financialSummary={data.financialSummary} />
          </div>
        )
      case 'activity':
        return (
          <div data-testid="activity-timeline">
            <ActivityTab 
              customerId={customer.id}
              recentActivities={data.recentActivities}
              upcomingActivities={data.upcomingActivities}
            />
          </div>
        )
      case 'recommendations':
        return (
          <div data-testid="recommendations-content">
            <RecommendationsTab 
              customerId={customer.id}
              recommendations={data.recommendations}
            />
          </div>
        )
      case 'contact-log':
        return (
          <div data-testid="contact-log-content">
            <ContactLogTab 
              customerId={customer.id}
              activities={data.recentActivities}
            />
          </div>
        )
      default:
        return (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Tab not found</h3>
            <p className="text-gray-600">The requested tab could not be found.</p>
          </div>
        )
    }
  }

  return (
    <div className="max-w-7xl mx-auto">
      {renderTabContent()}
    </div>
  )
}
