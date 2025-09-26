'use client'

import { CustomerProfileResponse } from '@/lib/data/interfaces'
import { Icon } from '@/components/ui/Icon'

interface FinancialSummaryCardsProps {
  summary: CustomerProfileResponse['financialSummary']
}

interface FinancialCard {
  title: string
  value: string
  icon: string
  gradient: string
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
}

function formatCurrency(amount: number, currency: string = 'THB'): string {
  if (currency === 'THB') {
    // Format Thai Baht with proper notation
    if (amount >= 1000000) { // 1 million
      return `฿${(amount / 1000000).toFixed(1)}M`
    } else if (amount >= 1000) { // 1 thousand
      return `฿${(amount / 1000).toFixed(1)}K`
    } else {
      return `฿${amount.toLocaleString('th-TH')}`
    }
  }

  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function FinancialSummaryCards({ summary }: FinancialSummaryCardsProps) {
  const cards: FinancialCard[] = [
    {
      title: 'Total Premium Paid',
      value: formatCurrency(summary.totalPremiumPaid),
      icon: 'dollar-sign',
      gradient: 'from-green-500 to-emerald-600',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Total Coverage',
      value: formatCurrency(summary.totalCoverage),
      icon: 'shield-halved',
      gradient: 'from-blue-500 to-cyan-600',
      change: 'Active',
      changeType: 'neutral'
    },
    {
      title: 'Active Policies',
      value: summary.activePolicies.toString(),
      icon: 'clipboard-list',
      gradient: 'from-purple-500 to-violet-600',
      change: `${summary.activePolicies} policies`,
      changeType: 'neutral'
    },
    {
      title: 'Pending Claims',
      value: summary.pendingClaims.toString(),
      icon: 'exclamation-triangle',
      gradient: 'from-orange-500 to-red-600',
      change: summary.pendingClaims > 0 ? 'Needs attention' : 'All clear',
      changeType: summary.pendingClaims > 0 ? 'negative' : 'positive'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white transform hover:scale-105 transition-transform duration-200`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <Icon name={card.icon} className="text-white text-xl" />
            </div>
            <span className={`text-sm font-semibold ${
              card.changeType === 'positive' ? 'text-green-200' :
              card.changeType === 'negative' ? 'text-red-200' : 'text-white/80'
            }`}>
              {card.change}
            </span>
          </div>
          <h4 className="text-2xl font-bold mb-1">{card.value}</h4>
          <p className="text-sm text-white/80">{card.title}</p>
        </div>
      ))}
      
      {/* Next Renewal Card */}
      {summary.nextRenewal && (
        <div className="md:col-span-2 lg:col-span-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <Icon name="calendar-days" className="text-white text-xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold">Next Renewal</h4>
                <p className="text-white/80">
                  {new Intl.DateTimeFormat('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }).format(summary.nextRenewal.date)}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{formatCurrency(summary.nextRenewal.amount)}</p>
              <p className="text-white/80 text-sm">Renewal Amount</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
