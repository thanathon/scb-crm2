'use client'

import { Customer, CustomerProfileResponse } from '@/lib/data/interfaces'
import BasicInformationCard from '../cards/BasicInformationCard'
import DemographicsCard from '../cards/DemographicsCard'
import PreferencesCard from '../cards/PreferencesCard'
import FinancialSummaryCards from '../cards/FinancialSummaryCards'
import RecentActivitiesCard from '../cards/RecentActivitiesCard'
import UpcomingActivitiesCard from '../cards/UpcomingActivitiesCard'

interface OverviewTabProps {
  customer: Customer
  data: CustomerProfileResponse
}

export default function OverviewTab({ customer, data }: OverviewTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column - Customer Information */}
      <div className="lg:col-span-1 space-y-6">
        <BasicInformationCard customer={customer} />
        <DemographicsCard customer={customer} />
        <PreferencesCard customer={customer} />
      </div>
      
      {/* Right Column - Financial & Activity Information */}
      <div className="lg:col-span-2 space-y-6">
        <FinancialSummaryCards summary={data.financialSummary} />
        <RecentActivitiesCard activities={data.recentActivities} />
        <UpcomingActivitiesCard activities={data.upcomingActivities} />
      </div>
    </div>
  )
}
