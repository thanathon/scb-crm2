'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Customer, CustomerProfileResponse } from '@/lib/data/interfaces'
import { CustomerProfileProvider } from '@/contexts/CustomerProfileContext'
import CustomerHeader from './CustomerHeader'
import CustomerTabs from './CustomerTabs'
import CustomerContent from './CustomerContent'
import DashboardSidebar from '@/app/dashboard/components/DashboardSidebar'

interface CustomerProfileLayoutProps {
  customer: Customer
  initialData: CustomerProfileResponse
  activeTab: string
}

export default function CustomerProfileLayout({
  customer,
  initialData,
  activeTab
}: CustomerProfileLayoutProps) {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentTab, setCurrentTab] = useState(activeTab)

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab)
    // Update URL without page reload
    router.push(`/customers/${customer.id}?tab=${tab}`, { scroll: false })
  }

  const handleEditProfile = () => {
    // TODO: Open edit profile modal
    console.log('Edit profile for:', customer.id)
  }

  const handleGenerateQuote = () => {
    // TODO: Navigate to quote generation
    console.log('Generate quote for:', customer.id)
  }

  const handleContact = () => {
    // TODO: Open contact modal or initiate call
    console.log('Contact customer:', customer.id)
  }

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
  }

  return (
    <CustomerProfileProvider customerId={customer.id} initialData={initialData}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <CustomerHeader
          customer={customer}
          onEditProfile={handleEditProfile}
          onGenerateQuote={handleGenerateQuote}
          onContact={handleContact}
          onToggleSidebar={handleToggleSidebar}
          sidebarOpen={sidebarOpen}
        />

        <div className="flex">
          {/* Sidebar */}
          <DashboardSidebar
            isOpen={sidebarOpen}
            onClose={handleCloseSidebar}
            monthlyTarget={{
              current: 2400000,
              target: 3500000,
              percentage: 68,
              currency: 'THB'
            }}
          />

          {/* Main Content */}
          <main className="flex-1 lg:ml-0">
            {/* Tab Navigation */}
            <CustomerTabs
              activeTab={currentTab}
              customer={customer}
              data={initialData}
              onTabChange={handleTabChange}
            />

            {/* Tab Content */}
            <div className="p-6">
              <CustomerContent
                activeTab={currentTab}
                customer={customer}
                data={initialData}
              />
            </div>
          </main>
        </div>
      </div>
    </CustomerProfileProvider>
  )
}
