/**
 * Data layer interfaces and types
 * This module defines the contracts for data access that can be implemented
 * by different data sources (JSON, database, API, etc.)
 */

export interface User {
  id: string
  email: string
  name: string
  role: 'user' | 'admin'
  roleId: string // For RBAC system
  passwordHash: string
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}

export interface CreateUserData {
  email: string
  name: string
  role: 'user' | 'admin'
  roleId?: string // Optional, defaults to role value
  password: string
  isActive?: boolean // Optional, defaults to true
}

export interface UpdateUserData {
  name?: string
  role?: 'user' | 'admin'
  roleId?: string // For RBAC system
  password?: string
  isActive?: boolean
}

export interface UserFilter {
  email?: string
  role?: 'user' | 'admin'
  isActive?: boolean
}

/**
 * Repository interface for user data operations
 * This abstraction allows switching between different data sources
 */
export interface UserRepository {
  /**
   * Find a user by their unique identifier
   */
  findById(id: string): Promise<User | null>

  /**
   * Find a user by their email address
   */
  findByEmail(email: string): Promise<User | null>

  /**
   * Find multiple users based on filter criteria
   */
  findMany(filter?: UserFilter): Promise<User[]>

  /**
   * Create a new user
   */
  create(userData: CreateUserData): Promise<User>

  /**
   * Update an existing user
   */
  update(id: string, userData: UpdateUserData): Promise<User | null>

  /**
   * Delete a user (soft delete - set isActive to false)
   */
  delete(id: string): Promise<boolean>

  /**
   * Check if a user exists with the given email
   */
  existsByEmail(email: string): Promise<boolean>
}

/**
 * Authentication service interface
 * Handles password hashing, verification, and user authentication
 */
export interface AuthService {
  /**
   * Hash a plain text password
   */
  hashPassword(password: string): Promise<string>

  /**
   * Verify a plain text password against a hash
   */
  verifyPassword(password: string, hash: string): Promise<boolean>

  /**
   * Authenticate a user with email and password
   */
  authenticate(email: string, password: string): Promise<User | null>

  /**
   * Validate password strength
   */
  validatePassword(password: string): { isValid: boolean; errors: string[] }
}

/**
 * Data source configuration
 */
export interface DataSourceConfig {
  type: 'json' | 'database' | 'api'
  connectionString?: string
  filePath?: string
  options?: Record<string, unknown>
}

/**
 * Public user data (without sensitive information)
 */
export interface PublicUser {
  id: string
  email: string
  name: string
  role: 'user' | 'admin'
  createdAt: Date
  isActive: boolean
}

/**
 * Convert User to PublicUser (remove sensitive data)
 */
export function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: user.createdAt,
    isActive: user.isActive,
  }
}

/**
 * Session payload for JWT tokens
 */
export interface SessionPayload {
  userId: string
  email: string
  name: string
  role: 'user' | 'admin'
  expiresAt: Date
  [key: string]: unknown // Add index signature for JWT compatibility
}

/**
 * Customer Profile Data Models
 */
export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  dateOfBirth: Date
  age: number
  avatar?: string
  address: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  demographics: {
    gender: 'male' | 'female' | 'other'
    maritalStatus: 'single' | 'married' | 'divorced' | 'widowed'
    occupation: string
    annualIncome: number
  }
  preferences: {
    communicationChannel: 'email' | 'phone' | 'sms' | 'whatsapp'
    language: string
    timezone: string
  }
  status: 'active' | 'inactive' | 'prospect'
  assignedAgent: string
  createdAt: Date
  updatedAt: Date
  lastContactDate?: Date
  tags: string[]
  notes: string
}

export interface Policy {
  id: string
  customerId: string
  productId: string
  productName: string
  productType: 'life' | 'health' | 'auto' | 'home' | 'travel' | 'business'
  policyNumber: string
  premium: {
    amount: number
    frequency: 'monthly' | 'quarterly' | 'annually'
    currency: string
  }
  coverage: {
    amount: number
    deductible?: number
    benefits: string[]
    exclusions: string[]
  }
  status: 'active' | 'expired' | 'cancelled' | 'pending'
  startDate: Date
  endDate: Date
  renewalDate: Date
  lastPaymentDate?: Date
  nextPaymentDue?: Date
  claims: PolicyClaim[]
  documents: PolicyDocument[]
  createdAt: Date
  updatedAt: Date
}

export interface PolicyClaim {
  id: string
  policyId: string
  claimNumber: string
  type: string
  amount: number
  status: 'pending' | 'approved' | 'rejected' | 'paid'
  dateSubmitted: Date
  dateReported: Date
  dateResolved?: Date
  description: string
}

export interface PolicyDocument {
  id: string
  policyId: string
  name: string
  type: string
  url: string
  uploadedAt: Date
}

export interface CustomerActivity {
  id: string
  customerId: string
  leadId?: string
  type: 'call' | 'email' | 'meeting' | 'sms' | 'whatsapp' | 'claim' | 'payment' | 'renewal' | 'quote'
  channel: 'phone' | 'email' | 'in-person' | 'video-call' | 'chat' | 'system'
  subject: string
  description: string
  outcome?: 'successful' | 'no-answer' | 'callback-requested' | 'follow-up-needed' | 'completed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show'
  scheduledAt?: Date
  completedAt?: Date
  duration?: number // in minutes
  participants: string[] // user IDs
  attachments: ActivityAttachment[]
  followUpRequired: boolean
  followUpDate?: Date
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

export interface ActivityAttachment {
  id: string
  name: string
  type: string
  url: string
  size: number
}

export interface ProductRecommendation {
  id: string
  customerId: string
  productId: string
  productName: string
  productType: string
  recommendationScore: number // 0-100
  confidence: number // 0-100, alias for recommendationScore
  reason: string
  benefits: string[]
  estimatedPremium: {
    amount: number
    frequency: string
    currency: string
  }
  priority: 'low' | 'medium' | 'high'
  status: 'pending' | 'presented' | 'accepted' | 'rejected' | 'expired'
  validUntil: Date
  createdBy: string
  createdAt: Date
  updatedAt: Date
  presentedAt?: Date
  responseAt?: Date
  notes?: string
}

export interface CustomerProfileResponse {
  customer: Customer
  policies: Policy[]
  financialSummary: {
    totalPremiumPaid: number
    totalCoverage: number
    activePolicies: number
    pendingClaims: number
    outstandingPayments: number
    nextRenewal?: {
      policyId: string
      date: Date
      amount: number
    }
  }
  recentActivities: CustomerActivity[]
  upcomingActivities: CustomerActivity[]
  recommendations: ProductRecommendation[]
  metrics: {
    customerLifetimeValue: number
    riskScore: number
    satisfactionScore?: number
    lastContactDays: number
  }
}
