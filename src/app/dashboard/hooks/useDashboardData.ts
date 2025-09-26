'use client'

import { useState, useEffect } from 'react'
import { DashboardData } from '../types/dashboard'
import { DashboardService } from '../services/dashboard-service'

interface UseDashboardDataReturn {
  data: DashboardData | null
  loading: boolean
  error: string | null
  refreshData: () => Promise<void>
}

export function useDashboardData(): UseDashboardDataReturn {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      const dashboardData = await DashboardService.getDashboardData()
      setData(dashboardData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data')
      console.error('Dashboard data fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const refreshData = async () => {
    await fetchData()
  }

  useEffect(() => {
    fetchData()
  }, [])

  return {
    data,
    loading,
    error,
    refreshData
  }
}
