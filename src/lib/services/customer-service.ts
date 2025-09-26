/**
 * Customer Service Layer
 * Business logic for customer profile operations
 */

import { Customer, Policy, CustomerActivity, ProductRecommendation, CustomerProfileResponse } from '@/lib/data/interfaces'
import fs from 'fs/promises'
import path from 'path'

interface CustomerFilters {
  page?: number
  limit?: number
  type?: string[]
  channel?: string[]
  status?: string[]
  startDate?: Date
  endDate?: Date
}

interface CustomerProfileOptions {
  includeActivities?: boolean
  includePolicies?: boolean
  includeRecommendations?: boolean
  activityLimit?: number
}

export class CustomerService {
  private dataPath = path.join(process.cwd(), 'data', 'customers.json')

  private async loadCustomerData() {
    try {
      const data = await fs.readFile(this.dataPath, 'utf-8')
      return JSON.parse(data)
    } catch (error) {
      console.error('Error loading customer data:', error)
      return { customers: [], policies: [], activities: [], recommendations: [] }
    }
  }

  private async saveCustomerData(data: any) {
    try {
      await fs.writeFile(this.dataPath, JSON.stringify(data, null, 2))
    } catch (error) {
      console.error('Error saving customer data:', error)
      throw new Error('Failed to save customer data')
    }
  }

  async validateCustomerAccess(userId: string, customerId: string): Promise<boolean> {
    const data = await this.loadCustomerData()
    const customer = data.customers.find((c: Customer) => c.id === customerId)
    
    if (!customer) {
      return false
    }

    // For now, allow access if customer is assigned to the user
    // In a real system, this would check more complex permissions
    return customer.assignedAgent === userId
  }

  async getCustomerProfile(customerId: string, options: CustomerProfileOptions = {}): Promise<CustomerProfileResponse | null> {
    const data = await this.loadCustomerData()
    const customer = data.customers.find((c: Customer) => c.id === customerId)
    
    if (!customer) {
      return null
    }

    // Convert date strings to Date objects
    const customerWithDates = {
      ...customer,
      dateOfBirth: new Date(customer.dateOfBirth),
      createdAt: new Date(customer.createdAt),
      updatedAt: new Date(customer.updatedAt),
      lastContactDate: customer.lastContactDate ? new Date(customer.lastContactDate) : undefined
    }

    let policies: Policy[] = []
    let recentActivities: CustomerActivity[] = []
    let upcomingActivities: CustomerActivity[] = []
    let recommendations: ProductRecommendation[] = []

    if (options.includePolicies !== false) {
      policies = data.policies
        .filter((p: Policy) => p.customerId === customerId)
        .map((p: Policy) => ({
          ...p,
          startDate: new Date(p.startDate),
          endDate: new Date(p.endDate),
          renewalDate: new Date(p.renewalDate),
          lastPaymentDate: p.lastPaymentDate ? new Date(p.lastPaymentDate) : undefined,
          nextPaymentDue: p.nextPaymentDue ? new Date(p.nextPaymentDue) : undefined,
          createdAt: new Date(p.createdAt),
          updatedAt: new Date(p.updatedAt)
        }))
    }

    if (options.includeActivities !== false) {
      const allActivities = data.activities
        .filter((a: CustomerActivity) => a.customerId === customerId)
        .map((a: CustomerActivity) => ({
          ...a,
          scheduledAt: a.scheduledAt ? new Date(a.scheduledAt) : undefined,
          completedAt: a.completedAt ? new Date(a.completedAt) : undefined,
          followUpDate: a.followUpDate ? new Date(a.followUpDate) : undefined,
          createdAt: new Date(a.createdAt),
          updatedAt: new Date(a.updatedAt)
        }))

      const now = new Date()
      recentActivities = allActivities
        .filter((a: CustomerActivity) => a.status === 'completed')
        .sort((a: CustomerActivity, b: CustomerActivity) => (b.completedAt?.getTime() || 0) - (a.completedAt?.getTime() || 0))
        .slice(0, options.activityLimit || 10)

      upcomingActivities = allActivities
        .filter((a: CustomerActivity) => a.status === 'scheduled' && a.scheduledAt && a.scheduledAt > now)
        .sort((a: CustomerActivity, b: CustomerActivity) => (a.scheduledAt?.getTime() || 0) - (b.scheduledAt?.getTime() || 0))
        .slice(0, 5)
    }

    if (options.includeRecommendations !== false) {
      recommendations = data.recommendations
        .filter((r: ProductRecommendation) => r.customerId === customerId)
        .map((r: ProductRecommendation) => ({
          ...r,
          validUntil: new Date(r.validUntil),
          createdAt: new Date(r.createdAt),
          updatedAt: new Date(r.updatedAt),
          presentedAt: r.presentedAt ? new Date(r.presentedAt) : undefined,
          responseAt: r.responseAt ? new Date(r.responseAt) : undefined
        }))
    }

    // Calculate financial summary
    const activePolicies = policies.filter(p => p.status === 'active')
    const totalPremiumPaid = activePolicies.reduce((sum, p) => sum + p.premium.amount, 0)
    const totalCoverage = activePolicies.reduce((sum, p) => sum + p.coverage.amount, 0)
    const pendingClaims = policies.reduce((sum, p) => sum + p.claims.filter(c => c.status === 'pending').length, 0)

    // Find next renewal
    const nextRenewal = activePolicies
      .filter(p => p.renewalDate > new Date())
      .sort((a, b) => a.renewalDate.getTime() - b.renewalDate.getTime())[0]

    // Calculate metrics
    const lastContactDays = customer.lastContactDate 
      ? Math.floor((new Date().getTime() - new Date(customer.lastContactDate).getTime()) / (1000 * 60 * 60 * 24))
      : 999

    return {
      customer: customerWithDates,
      policies,
      financialSummary: {
        totalPremiumPaid,
        totalCoverage,
        activePolicies: activePolicies.length,
        pendingClaims,
        outstandingPayments: 0, // TODO: Calculate from payment data
        nextRenewal: nextRenewal ? {
          policyId: nextRenewal.id,
          date: nextRenewal.renewalDate,
          amount: nextRenewal.premium.amount
        } : undefined
      },
      recentActivities,
      upcomingActivities,
      recommendations,
      metrics: {
        customerLifetimeValue: totalPremiumPaid * 5, // Simple calculation
        riskScore: Math.floor(Math.random() * 100), // TODO: Implement risk scoring
        satisfactionScore: Math.floor(Math.random() * 100), // TODO: Implement satisfaction scoring
        lastContactDays
      }
    }
  }

  async updateCustomer(customerId: string, updates: Partial<Customer>, updatedBy: string): Promise<Customer | null> {
    const data = await this.loadCustomerData()
    const customerIndex = data.customers.findIndex((c: Customer) => c.id === customerId)
    
    if (customerIndex === -1) {
      return null
    }

    const updatedCustomer = {
      ...data.customers[customerIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    }

    data.customers[customerIndex] = updatedCustomer
    await this.saveCustomerData(data)

    return {
      ...updatedCustomer,
      dateOfBirth: new Date(updatedCustomer.dateOfBirth),
      createdAt: new Date(updatedCustomer.createdAt),
      updatedAt: new Date(updatedCustomer.updatedAt),
      lastContactDate: updatedCustomer.lastContactDate ? new Date(updatedCustomer.lastContactDate) : undefined
    }
  }

  async getCustomerActivities(customerId: string, filters: CustomerFilters = {}) {
    const data = await this.loadCustomerData()
    let activities = data.activities.filter((a: CustomerActivity) => a.customerId === customerId)

    // Apply filters
    if (filters.type) {
      activities = activities.filter((a: CustomerActivity) => filters.type!.includes(a.type))
    }
    if (filters.channel) {
      activities = activities.filter((a: CustomerActivity) => filters.channel!.includes(a.channel))
    }
    if (filters.status) {
      activities = activities.filter((a: CustomerActivity) => filters.status!.includes(a.status))
    }
    if (filters.startDate) {
      activities = activities.filter((a: CustomerActivity) => new Date(a.createdAt) >= filters.startDate!)
    }
    if (filters.endDate) {
      activities = activities.filter((a: CustomerActivity) => new Date(a.createdAt) <= filters.endDate!)
    }

    // Sort by creation date (newest first)
    activities.sort((a: CustomerActivity, b: CustomerActivity) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    // Pagination
    const page = filters.page || 1
    const limit = filters.limit || 20
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedActivities = activities.slice(startIndex, endIndex)

    // Convert date strings to Date objects
    const activitiesWithDates = paginatedActivities.map((a: CustomerActivity) => ({
      ...a,
      scheduledAt: a.scheduledAt ? new Date(a.scheduledAt) : undefined,
      completedAt: a.completedAt ? new Date(a.completedAt) : undefined,
      followUpDate: a.followUpDate ? new Date(a.followUpDate) : undefined,
      createdAt: new Date(a.createdAt),
      updatedAt: new Date(a.updatedAt)
    }))

    return {
      activities: activitiesWithDates,
      pagination: {
        page,
        limit,
        total: activities.length,
        hasMore: endIndex < activities.length
      },
      filters: {
        types: [...new Set(data.activities.map((a: CustomerActivity) => a.type))],
        channels: [...new Set(data.activities.map((a: CustomerActivity) => a.channel))],
        dateRange: {
          start: new Date(Math.min(...data.activities.map((a: CustomerActivity) => new Date(a.createdAt).getTime()))),
          end: new Date(Math.max(...data.activities.map((a: CustomerActivity) => new Date(a.createdAt).getTime())))
        }
      }
    }
  }

  async createActivity(customerId: string, activityData: Partial<CustomerActivity>): Promise<CustomerActivity> {
    const data = await this.loadCustomerData()
    
    const newActivity: CustomerActivity = {
      id: `act-${Date.now()}`,
      customerId,
      type: activityData.type!,
      channel: activityData.channel!,
      subject: activityData.subject!,
      description: activityData.description!,
      priority: activityData.priority || 'medium',
      status: activityData.status || 'completed',
      outcome: activityData.outcome,
      scheduledAt: activityData.scheduledAt,
      completedAt: activityData.completedAt || new Date(),
      duration: activityData.duration,
      participants: activityData.participants || [],
      attachments: activityData.attachments || [],
      followUpRequired: activityData.followUpRequired || false,
      followUpDate: activityData.followUpDate,
      createdBy: activityData.createdBy!,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    data.activities.push({
      ...newActivity,
      scheduledAt: newActivity.scheduledAt?.toISOString(),
      completedAt: newActivity.completedAt?.toISOString(),
      followUpDate: newActivity.followUpDate?.toISOString(),
      createdAt: newActivity.createdAt.toISOString(),
      updatedAt: newActivity.updatedAt.toISOString()
    })

    await this.saveCustomerData(data)
    return newActivity
  }
}

// Singleton instance
let customerServiceInstance: CustomerService | null = null

export function getCustomerService(): CustomerService {
  if (!customerServiceInstance) {
    customerServiceInstance = new CustomerService()
  }
  return customerServiceInstance
}
