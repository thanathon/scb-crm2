/**
 * Customer Profile Page
 * Dynamic route for displaying individual customer profiles
 */

import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { getCustomerService } from '@/lib/services/customer-service'
import CustomerProfileLayout from '@/components/customer/CustomerProfileLayout'
import CustomerProfileErrorBoundary from '@/components/customer/CustomerProfileErrorBoundary'
import CustomerProfileSkeleton from '@/components/customer/CustomerProfileSkeleton'

interface CustomerProfilePageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ tab?: string }>
}

async function getCustomerProfile(id: string) {
  try {
    const customerService = getCustomerService()
    const customerData = await customerService.getCustomerProfile(id, {
      includeActivities: true,
      includePolicies: true,
      includeRecommendations: true,
      activityLimit: 10
    })
    return customerData
  } catch (error) {
    console.error('Error fetching customer profile:', error)
    return null
  }
}

export default async function CustomerProfilePage({
  params,
  searchParams
}: CustomerProfilePageProps) {
  const { id } = await params
  const { tab = 'overview' } = await searchParams

  // Server-side data fetching with error handling
  const customerData = await getCustomerProfile(id)
  
  if (!customerData) {
    notFound()
  }

  return (
    <CustomerProfileErrorBoundary customerId={id}>
      <Suspense fallback={<CustomerProfileSkeleton />}>
        <CustomerProfileLayout
          customer={customerData.customer}
          initialData={customerData}
          activeTab={tab}
        />
      </Suspense>
    </CustomerProfileErrorBoundary>
  )
}

// Generate metadata for the page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const customerData = await getCustomerProfile(id)

  if (!customerData) {
    return {
      title: 'Customer Not Found - SCBx Insurance CRM',
    }
  }

  return {
    title: `${customerData.customer.name} - Customer Profile - SCBx Insurance CRM`,
    description: `View and manage ${customerData.customer.name}'s profile, policies, and activities.`,
  }
}
