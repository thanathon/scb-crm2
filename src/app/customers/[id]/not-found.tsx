/**
 * Customer Not Found Page
 * Displayed when a customer ID doesn't exist
 */

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import Navbar from '@/components/Navbar'

export default function CustomerNotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-lg text-center">
          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon name="user-slash" className="text-purple-600" size="xl" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Customer Not Found
          </h1>
          
          <p className="text-gray-600 mb-8">
            The customer profile you're looking for doesn't exist or may have been removed.
          </p>
          
          <div className="space-y-3">
            <Link href="/dashboard">
              <Button className="w-full">
                <Icon name="arrow-left" className="mr-2" size="sm" />
                Back to Dashboard
              </Button>
            </Link>
            
            <Link href="/customers">
              <Button variant="outline" className="w-full">
                <Icon name="users" className="mr-2" size="sm" />
                Browse All Customers
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
