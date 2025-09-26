'use client'

import { Icon } from '@/components/ui/Icon'
import { MetricCard } from '../types/dashboard'

interface MetricsGridProps {
  metrics: {
    policiesSold: MetricCard
    premiumGenerated: MetricCard
    conversionRate: MetricCard
    activeLeads: MetricCard
  }
}

interface MetricCardComponentProps {
  metric: MetricCard
}

function MetricCardComponent({ metric }: MetricCardComponentProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      {/* Header with Icon and Trend */}
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${metric.iconBgColor} rounded-2xl flex items-center justify-center`}>
          <Icon name={metric.icon} className={`${metric.iconColor} text-xl`} />
        </div>
        <span className={`text-sm font-semibold ${metric.trend.color}`}>
          {metric.trend.value}
        </span>
      </div>

      {/* Value */}
      <h3 className="text-2xl font-bold text-gray-900 mb-1">
        {metric.value}
      </h3>

      {/* Title */}
      <p className="text-gray-600 text-sm mb-2">
        {metric.title}
      </p>

      {/* Period */}
      <p className="text-xs text-gray-400">
        {metric.period}
      </p>
    </div>
  )
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
  const metricsList = [
    metrics.policiesSold,
    metrics.premiumGenerated,
    metrics.conversionRate,
    metrics.activeLeads
  ]

  return (
    <section 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      aria-label="Performance metrics"
    >
      {metricsList.map((metric) => (
        <MetricCardComponent key={metric.id} metric={metric} />
      ))}
    </section>
  )
}
