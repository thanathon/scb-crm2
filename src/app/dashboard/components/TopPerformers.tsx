'use client'

import { Icon } from '@/components/ui/Icon'

interface Product {
  id: string
  name: string
  icon: string
  iconColor: string
  iconBgColor: string
  policiesSold: number
  premium: string
  gradientFrom: string
  gradientTo: string
}

interface Renewal {
  id: string
  customerName: string
  avatar: string
  policyType: string
  premium: string
  daysRemaining: number
  urgency: 'high' | 'medium' | 'low'
}

const topProducts: Product[] = [
  {
    id: '1',
    name: 'Comprehensive Health',
    icon: 'heart-pulse',
    iconColor: 'text-white',
    iconBgColor: 'bg-green-600',
    policiesSold: 23,
    premium: '฿1.2M',
    gradientFrom: 'from-green-50',
    gradientTo: 'to-green-100'
  },
  {
    id: '2',
    name: 'Motor Comprehensive',
    icon: 'car',
    iconColor: 'text-white',
    iconBgColor: 'bg-blue-600',
    policiesSold: 18,
    premium: '฿850K',
    gradientFrom: 'from-blue-50',
    gradientTo: 'to-blue-100'
  },
  {
    id: '3',
    name: 'Term Life Insurance',
    icon: 'shield-heart',
    iconColor: 'text-white',
    iconBgColor: 'bg-purple-600',
    policiesSold: 6,
    premium: '฿380K',
    gradientFrom: 'from-purple-50',
    gradientTo: 'to-purple-100'
  }
]

const upcomingRenewals: Renewal[] = [
  {
    id: '1',
    customerName: 'Sarah Johnson',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-6.jpg',
    policyType: 'Life Insurance Policy',
    premium: '฿45,000',
    daysRemaining: 3,
    urgency: 'high'
  },
  {
    id: '2',
    customerName: 'Michael Chen',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-8.jpg',
    policyType: 'Health Insurance Policy',
    premium: '฿32,000',
    daysRemaining: 7,
    urgency: 'medium'
  },
  {
    id: '3',
    customerName: 'Priya Sharma',
    avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-7.jpg',
    policyType: 'Motor Insurance Policy',
    premium: '฿28,500',
    daysRemaining: 14,
    urgency: 'low'
  }
]

export default function TopPerformers() {
  const handleContactCustomer = (customerId: string) => {
    // TODO: Implement contact customer
    console.log('Contact customer:', customerId)
  }

  const getUrgencyColor = (urgency: string, daysRemaining: number) => {
    if (daysRemaining <= 3) return 'text-red-600'
    if (daysRemaining <= 7) return 'text-yellow-600'
    return 'text-green-600'
  }

  const getUrgencyBg = (urgency: string, daysRemaining: number) => {
    if (daysRemaining <= 3) return 'bg-red-50 border-red-200'
    if (daysRemaining <= 7) return 'bg-yellow-50 border-yellow-200'
    return 'bg-green-50 border-green-200'
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Top Performing Products */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Products</h3>
        <div className="space-y-4">
          {topProducts.map((product) => (
            <div
              key={product.id}
              className={`flex items-center justify-between p-4 bg-gradient-to-r ${product.gradientFrom} ${product.gradientTo} rounded-2xl`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 ${product.iconBgColor} rounded-2xl flex items-center justify-center`}>
                  <Icon name={product.icon} className={product.iconColor} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{product.name}</h4>
                  <p className="text-sm text-gray-600">{product.policiesSold} policies sold this month</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">{product.premium}</p>
                <p className="text-xs text-gray-500">Premium</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Renewals */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Upcoming Renewals</h3>
        <div className="space-y-4">
          {upcomingRenewals.map((renewal) => (
            <div
              key={renewal.id}
              className={`flex items-center justify-between p-4 border rounded-2xl ${getUrgencyBg(renewal.urgency, renewal.daysRemaining)}`}
            >
              <div className="flex items-center space-x-4">
                <img
                  src={renewal.avatar}
                  alt={renewal.customerName}
                  className="w-10 h-10 rounded-2xl object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{renewal.customerName}</h4>
                  <p className="text-sm text-gray-600">{renewal.policyType}</p>
                  <p className={`text-xs font-medium ${getUrgencyColor(renewal.urgency, renewal.daysRemaining)}`}>
                    Expires in {renewal.daysRemaining} days
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">{renewal.premium}</p>
                <button
                  onClick={() => handleContactCustomer(renewal.id)}
                  className={`mt-2 px-3 py-1 rounded-xl text-xs font-medium transition-colors ${
                    renewal.daysRemaining <= 3
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : renewal.daysRemaining <= 7
                      ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  Contact
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
