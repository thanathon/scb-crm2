'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Customer } from '@/lib/data/interfaces'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import Navbar from '@/components/Navbar'

interface CustomerHeaderProps {
  customer: Customer
  onEditProfile: () => void
  onGenerateQuote: () => void
  onContact: () => void
  onToggleSidebar: () => void
  sidebarOpen: boolean
}

function BackButton() {
  const router = useRouter()
  
  return (
    <button
      onClick={() => router.back()}
      className="text-gray-600 hover:text-purple-600 transition-colors p-2 rounded-xl hover:bg-gray-100"
      aria-label="Go back"
    >
      <Icon name="chevron-left" size="lg" />
    </button>
  )
}

function CustomerAvatar({ customer }: { customer: Customer }) {
  return (
    <img
      src={customer.avatar || '/default-avatar.png'}
      alt={customer.name}
      className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-sm"
      onError={(e) => {
        const target = e.target as HTMLImageElement
        target.src = '/default-avatar.png'
      }}
    />
  )
}

function CustomerBasicInfo({ customer }: { customer: Customer }) {
  const getStatusBadge = (status: Customer['status']) => {
    const statusConfig = {
      active: {
        label: 'Active Customer',
        className: 'bg-green-100 text-green-700'
      },
      inactive: {
        label: 'Inactive',
        className: 'bg-gray-100 text-gray-700'
      },
      prospect: {
        label: 'Prospect',
        className: 'bg-blue-100 text-blue-700'
      }
    }

    const config = statusConfig[status]
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.className}`}>
        {config.label}
      </span>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900" data-testid="customer-name">
        {customer.name}
      </h1>
      <div className="flex items-center space-x-4 mt-1">
        <span className="text-gray-600" data-testid="customer-email">
          {customer.email}
        </span>
        <span className="text-gray-600" data-testid="customer-phone">
          {customer.phone}
        </span>
        <span data-testid="customer-status">
          {getStatusBadge(customer.status)}
        </span>
      </div>
    </div>
  )
}

function CustomerActions({
  onEditProfile,
  onGenerateQuote,
  onContact
}: {
  onEditProfile: () => void
  onGenerateQuote: () => void
  onContact: () => void
}) {
  return (
    <div className="flex items-center space-x-3">
      <Button
        variant="outline"
        onClick={onEditProfile}
        className="bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200"
      >
        <Icon name="pen" className="mr-2" size="sm" />
        Edit Profile
      </Button>
      <Button
        variant="outline"
        onClick={onGenerateQuote}
        className="bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200"
      >
        <Icon name="file-invoice" className="mr-2" size="sm" />
        Generate Quote
      </Button>
      <Button
        onClick={onContact}
        className="bg-green-600 text-white hover:bg-green-700"
      >
        <Icon name="phone" className="mr-2" size="sm" />
        Contact
      </Button>
    </div>
  )
}

function MobileCustomerHeader({ customer, onToggleSidebar }: { customer: Customer; onToggleSidebar: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="lg:hidden" data-testid="mobile-customer-header">
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BackButton />
            <button
              onClick={onToggleSidebar}
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors rounded-xl hover:bg-gray-100"
              aria-label="Toggle sidebar"
            >
              <Icon name="bars" />
            </button>
            <div className="flex items-center space-x-3">
              <CustomerAvatar customer={customer} />
              <div>
                <h1 className="text-lg font-bold text-gray-900">{customer.name}</h1>
                <p className="text-sm text-gray-600">{customer.email}</p>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon name="ellipsis-vertical" />
          </Button>
        </div>
        
        {/* Mobile Action Menu */}
        {isMenuOpen && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-2">
              <Button variant="outline" size="sm" className="text-xs">
                <Icon name="pen" className="mr-1" size="sm" />
                Edit
              </Button>
              <Button variant="outline" size="sm" className="text-xs">
                <Icon name="file-invoice" className="mr-1" size="sm" />
                Quote
              </Button>
              <Button variant="default" size="sm" className="text-xs">
                <Icon name="phone" className="mr-1" size="sm" />
                Call
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function CustomerHeader({
  customer,
  onEditProfile,
  onGenerateQuote,
  onContact,
  onToggleSidebar,
  sidebarOpen
}: CustomerHeaderProps) {
  return (
    <>
      {/* Global Navbar */}
      <Navbar />
      
      {/* Mobile Header */}
      <MobileCustomerHeader customer={customer} onToggleSidebar={onToggleSidebar} />
      
      {/* Desktop Header */}
      <section className="hidden lg:block bg-white border-b border-gray-200 px-6 py-4 sticky top-14 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <BackButton />
            <div className="flex items-center space-x-4">
              <CustomerAvatar customer={customer} />
              <CustomerBasicInfo customer={customer} />
            </div>
          </div>
          <CustomerActions
            onEditProfile={onEditProfile}
            onGenerateQuote={onGenerateQuote}
            onContact={onContact}
          />
        </div>
      </section>
    </>
  )
}
