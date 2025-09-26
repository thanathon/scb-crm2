'use client'

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import useSWR from 'swr'
import { Customer, CustomerProfileResponse, CustomerActivity, ProductRecommendation } from '@/lib/data/interfaces'
import { CSRFClientHelper } from '@/lib/security/csrf-client'

interface CustomerProfileContextType {
  customer: Customer | null
  profileData: CustomerProfileResponse | null
  activeTab: string
  isLoading: boolean
  error: string | null
  
  // Actions
  setActiveTab: (tab: string) => void
  updateCustomer: (updates: Partial<Customer>) => Promise<void>
  addActivity: (activity: Omit<CustomerActivity, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  updateActivity: (id: string, updates: Partial<CustomerActivity>) => Promise<void>
  addRecommendation: (recommendation: Omit<ProductRecommendation, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  refreshData: () => Promise<void>
}

interface CustomerProfileState {
  customer: Customer | null
  profileData: CustomerProfileResponse | null
  activeTab: string
  isLoading: boolean
  error: string | null
}

const CustomerProfileContext = createContext<CustomerProfileContextType | undefined>(undefined)

// Fetcher function for SWR
const fetcher = async (url: string) => {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...CSRFClientHelper.addTokenToHeaders()
    }
  })

  if (!response.ok) {
    throw new Error('Failed to fetch customer data')
  }

  return response.json()
}

interface CustomerProfileProviderProps {
  children: ReactNode
  customerId: string
  initialData?: CustomerProfileResponse
}

export function CustomerProfileProvider({ 
  children, 
  customerId, 
  initialData 
}: CustomerProfileProviderProps) {
  const [state, setState] = useState<CustomerProfileState>({
    customer: initialData?.customer || null,
    profileData: initialData || null,
    activeTab: 'overview',
    isLoading: false,
    error: null
  })

  // Data fetching with SWR for caching and revalidation
  const { data, error, mutate } = useSWR(
    `/api/customers/${customerId}`,
    fetcher,
    {
      fallbackData: initialData,
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 30000, // 30 seconds
      onError: (error) => {
        setState(prev => ({ ...prev, error: error.message }))
      }
    }
  )

  // Actions implementation
  const setActiveTab = useCallback((tab: string) => {
    setState(prev => ({ ...prev, activeTab: tab }))
  }, [])

  const updateCustomer = useCallback(async (updates: Partial<Customer>) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }))

      const response = await fetch(`/api/customers/${customerId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...CSRFClientHelper.addTokenToHeaders()
        },
        body: JSON.stringify(updates)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update customer')
      }
      
      const { customer: updatedCustomer } = await response.json()
      
      // Optimistically update the cache
      mutate({ ...data, customer: updatedCustomer }, false)
      
      setState(prev => ({ 
        ...prev, 
        customer: updatedCustomer,
        isLoading: false 
      }))
    } catch (error) {
      console.error('Error updating customer:', error)
      setState(prev => ({ 
        ...prev, 
        error: error instanceof Error ? error.message : 'Failed to update customer',
        isLoading: false 
      }))
      throw error
    }
  }, [customerId, data, mutate])

  const addActivity = useCallback(async (activityData: Omit<CustomerActivity, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }))

      const response = await fetch(`/api/customers/${customerId}/activities`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...CSRFClientHelper.addTokenToHeaders()
        },
        body: JSON.stringify(activityData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to create activity')
      }
      
      const { activity: newActivity } = await response.json()
      
      // Refresh the data to include the new activity
      await mutate()
      
      setState(prev => ({ ...prev, isLoading: false }))
      
      return newActivity
    } catch (error) {
      console.error('Error creating activity:', error)
      setState(prev => ({ 
        ...prev, 
        error: error instanceof Error ? error.message : 'Failed to create activity',
        isLoading: false 
      }))
      throw error
    }
  }, [customerId, mutate])

  const updateActivity = useCallback(async (id: string, updates: Partial<CustomerActivity>) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }))

      const response = await fetch(`/api/customers/${customerId}/activities/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...CSRFClientHelper.addTokenToHeaders()
        },
        body: JSON.stringify(updates)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update activity')
      }
      
      // Refresh the data
      await mutate()
      
      setState(prev => ({ ...prev, isLoading: false }))
    } catch (error) {
      console.error('Error updating activity:', error)
      setState(prev => ({ 
        ...prev, 
        error: error instanceof Error ? error.message : 'Failed to update activity',
        isLoading: false 
      }))
      throw error
    }
  }, [customerId, mutate])

  const addRecommendation = useCallback(async (recommendationData: Omit<ProductRecommendation, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }))

      const response = await fetch(`/api/customers/${customerId}/recommendations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...CSRFClientHelper.addTokenToHeaders()
        },
        body: JSON.stringify(recommendationData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to create recommendation')
      }
      
      // Refresh the data
      await mutate()
      
      setState(prev => ({ ...prev, isLoading: false }))
    } catch (error) {
      console.error('Error creating recommendation:', error)
      setState(prev => ({ 
        ...prev, 
        error: error instanceof Error ? error.message : 'Failed to create recommendation',
        isLoading: false 
      }))
      throw error
    }
  }, [customerId, mutate])

  const refreshData = useCallback(async () => {
    await mutate()
  }, [mutate])

  const contextValue: CustomerProfileContextType = {
    customer: data?.customer || state.customer,
    profileData: data || state.profileData,
    activeTab: state.activeTab,
    isLoading: state.isLoading || !data,
    error: error?.message || state.error,
    setActiveTab,
    updateCustomer,
    addActivity,
    updateActivity,
    addRecommendation,
    refreshData
  }

  return (
    <CustomerProfileContext.Provider value={contextValue}>
      {children}
    </CustomerProfileContext.Provider>
  )
}

export function useCustomerProfile() {
  const context = useContext(CustomerProfileContext)
  if (context === undefined) {
    throw new Error('useCustomerProfile must be used within a CustomerProfileProvider')
  }
  return context
}
