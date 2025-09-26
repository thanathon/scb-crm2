'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { ChartData } from '../types/dashboard'

interface ChartsSectionProps {
  charts: {
    salesPerformance: ChartData
    leadPipeline: ChartData
    leadStatusDistribution: ChartData
  }
}

interface ChartPlaceholderProps {
  title: string
  type: 'line' | 'bar' | 'donut'
  height?: string
  data?: any[]
  timeRange?: string[]
  onTimeRangeChange?: (range: string) => void
  showControls?: boolean
}

function ChartPlaceholder({ 
  title, 
  type, 
  height = 'h-64', 
  data, 
  timeRange,
  onTimeRangeChange,
  showControls = false 
}: ChartPlaceholderProps) {
  const getChartIcon = () => {
    switch (type) {
      case 'line': return 'chart-line'
      case 'bar': return 'chart-bar'
      case 'donut': return 'chart-pie'
      default: return 'chart-line'
    }
  }

  const getChartDescription = () => {
    switch (type) {
      case 'line': return 'Line chart showing trends over time'
      case 'bar': return 'Bar chart showing comparative data'
      case 'donut': return 'Donut chart showing distribution'
      default: return 'Chart visualization'
    }
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      {/* Chart Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {showControls && (
          <select 
            className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white"
            onChange={(e) => onTimeRangeChange?.(e.target.value)}
          >
            <option value="6months">Last 6 months</option>
            <option value="3months">Last 3 months</option>
            <option value="year">This year</option>
          </select>
        )}
        {!showControls && type === 'donut' && (
          <button className="text-purple-600 text-sm font-medium hover:text-purple-700 transition-colors">
            View Details
          </button>
        )}
      </div>

      {/* Chart Placeholder */}
      <div className={`${height} bg-gray-50 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-gray-200`}>
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
            <Icon name={getChartIcon()} className="text-gray-400 text-2xl" />
          </div>
          <h4 className="text-lg font-medium text-gray-600 mb-2">{title}</h4>
          <p className="text-sm text-gray-500 mb-4">{getChartDescription()}</p>
          
          {/* Sample Data Preview */}
          {data && (
            <div className="text-xs text-gray-400">
              {type === 'line' && timeRange && (
                <div className="flex space-x-4">
                  {timeRange.slice(0, 3).map((month, index) => (
                    <span key={month}>{month}: ฿{(data[index] / 1000000).toFixed(1)}M</span>
                  ))}
                </div>
              )}
              {type === 'donut' && Array.isArray(data) && (
                <div className="grid grid-cols-2 gap-2">
                  {data.map((item: any) => (
                    <div key={item.name} className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.name}: {item.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ChartsSection({ charts }: ChartsSectionProps) {
  const [salesTimeRange, setSalesTimeRange] = useState('6months')

  const handleSalesTimeRangeChange = (range: string) => {
    setSalesTimeRange(range)
    // TODO: Fetch new data based on time range
    console.log('Sales time range changed to:', range)
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6" aria-label="Performance charts">
      {/* Sales Performance Chart */}
      <ChartPlaceholder
        title="Sales Performance"
        type="line"
        data={charts.salesPerformance.data}
        timeRange={charts.salesPerformance.timeRange}
        onTimeRangeChange={handleSalesTimeRangeChange}
        showControls={true}
      />

      {/* Lead Pipeline Chart */}
      <ChartPlaceholder
        title="Lead Pipeline"
        type="bar"
        data={charts.leadPipeline.data}
      />
    </section>
  )
}
