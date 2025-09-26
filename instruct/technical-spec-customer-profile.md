# Customer Profile Page - Technical Specification

## 1. Overview

This document provides comprehensive technical specifications for implementing the Customer Profile Page feature in the SCBx Insurance Broker CRM system. The feature enables agents to view detailed customer information, manage policies, track activities, and access product recommendations through a modern, responsive interface.

## 2. Architecture Overview

### 2.1 Component Structure
```
/customers/[id]
├── CustomerProfileLayout (Main Layout)
├── CustomerHeader (Profile Header)
├── CustomerSidebar (Navigation & Quick Stats)
├── CustomerContent (Tabbed Content Area)
│   ├── OverviewTab
│   ├── PoliciesTab
│   ├── ActivityTab
│   ├── RecommendationsTab
│   └── ContactLogTab
├── ProductModal (Product Detail Modal)
└── ChatbotDrawer (Assistant Integration)
```

### 2.2 Data Flow Architecture
```
Client Request → Next.js Route → API Middleware → Service Layer → Repository → JSON/Database
```

## 3. Data Models & Interfaces

### 3.1 Core Data Models

```typescript
// Customer Profile Data Model
interface Customer {
  id: string
  name: string
  email: string
  phone: string
  dateOfBirth: Date
  age: number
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

// Policy Data Model
interface Policy {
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

// Activity Data Model
interface Activity {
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

// Product Recommendation Data Model
interface ProductRecommendation {
  id: string
  customerId: string
  productId: string
  productName: string
  productType: string
  recommendationScore: number // 0-100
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
```

### 3.2 API Response Interfaces

```typescript
// Customer Profile API Response
interface CustomerProfileResponse {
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
  recentActivities: Activity[]
  upcomingActivities: Activity[]
  recommendations: ProductRecommendation[]
  metrics: {
    customerLifetimeValue: number
    riskScore: number
    satisfactionScore?: number
    lastContactDays: number
  }
}

// Activity Timeline Response
interface ActivityTimelineResponse {
  activities: Activity[]
  pagination: {
    page: number
    limit: number
    total: number
    hasMore: boolean
  }
  filters: {
    types: string[]
    channels: string[]
    dateRange: {
      start: Date
      end: Date
    }
  }
}
```

## 4. API Endpoints Specification

### 4.1 Customer Profile Endpoints

```typescript
// GET /api/customers/[id] - Get customer profile with all related data
export interface GetCustomerProfileRequest {
  params: { id: string }
  query?: {
    include?: ('policies' | 'activities' | 'recommendations')[]
    activityLimit?: number
  }
}

// PUT /api/customers/[id] - Update customer profile
export interface UpdateCustomerRequest {
  params: { id: string }
  body: Partial<Customer>
}

// GET /api/customers/[id]/activities - Get customer activities with pagination
export interface GetCustomerActivitiesRequest {
  params: { id: string }
  query: {
    page?: number
    limit?: number
    type?: Activity['type'][]
    channel?: Activity['channel'][]
    startDate?: string
    endDate?: string
    status?: Activity['status'][]
  }
}

// POST /api/customers/[id]/activities - Create new activity
export interface CreateActivityRequest {
  params: { id: string }
  body: Omit<Activity, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>
}

// GET /api/customers/[id]/recommendations - Get product recommendations
export interface GetRecommendationsRequest {
  params: { id: string }
  query?: {
    status?: ProductRecommendation['status'][]
    priority?: ProductRecommendation['priority'][]
  }
}

// POST /api/customers/[id]/recommendations - Create new recommendation
export interface CreateRecommendationRequest {
  params: { id: string }
  body: Omit<ProductRecommendation, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>
}
```

### 4.2 Security & Middleware Implementation

```typescript
// Customer Profile API with Security
export const GET = withAuthorization(
  async (request: NextRequest, session, { params }: RouteParams) => {
    const { id } = await params
    
    // Validate customer access permissions
    const hasAccess = await validateCustomerAccess(session.userId, id)
    if (!hasAccess) {
      return createCSRFProtectedResponse(
        { error: 'Access denied' },
        { status: 403 },
        session.csrfToken
      )
    }

    // Apply rate limiting for customer data access
    const rateLimitResult = checkRateLimit(request, {
      maxRequests: 100,
      windowMs: 60000, // 1 minute
      keyGenerator: (req) => `customer-access:${session.userId}:${id}`
    })

    if (!rateLimitResult.success) {
      return rateLimitResult.response!
    }

    // Fetch customer data
    const customerService = getCustomerService()
    const customerData = await customerService.getCustomerProfile(id, {
      includeActivities: true,
      includePolicies: true,
      includeRecommendations: true
    })

    return createCSRFProtectedResponse(
      customerData,
      { status: 200 },
      session.csrfToken
    )
  },
  {
    requiredPermissions: [Permission.VIEW_CUSTOMERS],
    requireCSRF: false, // GET requests don't need CSRF
  }
)
```

## 5. Component Architecture

### 5.1 Main Layout Component

```typescript
// app/customers/[id]/page.tsx
interface CustomerProfilePageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ tab?: string }>
}

export default async function CustomerProfilePage({
  params,
  searchParams
}: CustomerProfilePageProps) {
  const { id } = await params
  const { tab = 'overview' } = await searchParams

  // Server-side data fetching with error handling
  const customerData = await getCustomerProfile(id)
  
  if (!customerData) {
    notFound()
  }

  return (
    <CustomerProfileLayout
      customer={customerData.customer}
      initialData={customerData}
      activeTab={tab}
    />
  )
}
```

### 5.2 Customer Header Component

```typescript
// components/customer/CustomerHeader.tsx
interface CustomerHeaderProps {
  customer: Customer
  onEditProfile: () => void
  onGenerateQuote: () => void
  onContact: () => void
}

export function CustomerHeader({
  customer,
  onEditProfile,
  onGenerateQuote,
  onContact
}: CustomerHeaderProps) {
  return (
    <section className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <BackButton />
          <CustomerAvatar customer={customer} />
          <CustomerBasicInfo customer={customer} />
        </div>
        <CustomerActions
          onEditProfile={onEditProfile}
          onGenerateQuote={onGenerateQuote}
          onContact={onContact}
        />
      </div>
    </section>
  )
}
```

### 5.3 Tabbed Content Components

```typescript
// components/customer/CustomerTabs.tsx
interface CustomerTabsProps {
  activeTab: string
  customer: Customer
  data: CustomerProfileResponse
  onTabChange: (tab: string) => void
}

export function CustomerTabs({ activeTab, customer, data, onTabChange }: CustomerTabsProps) {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'user' },
    { id: 'policies', label: 'Policies & Financials', icon: 'shield-halved', badge: data.policies.length },
    { id: 'activity', label: 'Activity Timeline', icon: 'clock' },
    { id: 'recommendations', label: 'Recommendations', icon: 'lightbulb', badge: data.recommendations.length },
    { id: 'contact-log', label: 'Contact Log', icon: 'phone' }
  ]

  return (
    <div className="border-b border-gray-200 bg-white">
      <nav className="flex space-x-8 px-6">
        {tabs.map((tab) => (
          <TabButton
            key={tab.id}
            tab={tab}
            isActive={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
          />
        ))}
      </nav>
    </div>
  )
}

// Overview Tab Component
export function OverviewTab({ customer, data }: { customer: Customer; data: CustomerProfileResponse }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 space-y-6">
        <BasicInformationCard customer={customer} />
        <DemographicsCard customer={customer} />
        <PreferencesCard customer={customer} />
      </div>
      <div className="lg:col-span-2 space-y-6">
        <FinancialSummaryCards summary={data.financialSummary} />
        <RecentActivitiesCard activities={data.recentActivities} />
        <UpcomingActivitiesCard activities={data.upcomingActivities} />
      </div>
    </div>
  )
}

// Policies Tab Component
export function PoliciesTab({ policies, financialSummary }: { policies: Policy[]; financialSummary: any }) {
  return (
    <div className="space-y-6">
      <PolicySummaryCards summary={financialSummary} />
      <PoliciesGrid policies={policies} />
      <PremiumPaymentChart policies={policies} />
    </div>
  )
}
```

### 5.4 UI Components with Design Tokens

```typescript
// components/customer/cards/BasicInformationCard.tsx
export function BasicInformationCard({ customer }: { customer: Customer }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
        <Button variant="ghost" size="icon">
          <Icon name="pen" className="text-purple-600" />
        </Button>
      </div>
      <div className="space-y-4">
        <InfoField label="Full Name" value={customer.name} />
        <InfoField label="Date of Birth" value={formatDate(customer.dateOfBirth)} />
        <InfoField label="Age" value={`${customer.age} years old`} />
        <InfoField label="Email" value={customer.email} />
        <InfoField label="Phone" value={customer.phone} />
        <InfoField label="Address" value={formatAddress(customer.address)} />
      </div>
    </div>
  )
}

// Financial Summary Cards with Gradient Backgrounds
export function FinancialSummaryCards({ summary }: { summary: any }) {
  const cards = [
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
          className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white`}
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
    </div>
  )
}
```

## 6. State Management

### 6.1 Customer Profile Context

```typescript
// contexts/CustomerProfileContext.tsx
interface CustomerProfileContextType {
  customer: Customer | null
  profileData: CustomerProfileResponse | null
  activeTab: string
  isLoading: boolean
  error: string | null

  // Actions
  setActiveTab: (tab: string) => void
  updateCustomer: (updates: Partial<Customer>) => Promise<void>
  addActivity: (activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  updateActivity: (id: string, updates: Partial<Activity>) => Promise<void>
  addRecommendation: (recommendation: Omit<ProductRecommendation, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  refreshData: () => Promise<void>
}

export function CustomerProfileProvider({ children, customerId }: { children: React.ReactNode; customerId: string }) {
  const [state, setState] = useState<CustomerProfileState>({
    customer: null,
    profileData: null,
    activeTab: 'overview',
    isLoading: true,
    error: null
  })

  // Data fetching with SWR for caching and revalidation
  const { data, error, mutate } = useSWR(
    `/api/customers/${customerId}`,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 30000 // 30 seconds
    }
  )

  // Actions implementation
  const updateCustomer = useCallback(async (updates: Partial<Customer>) => {
    try {
      const response = await fetch(`/api/customers/${customerId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...CSRFClientHelper.addTokenToHeaders()
        },
        body: JSON.stringify(updates)
      })

      if (!response.ok) throw new Error('Failed to update customer')

      const updatedCustomer = await response.json()
      mutate({ ...data, customer: updatedCustomer }, false)
    } catch (error) {
      console.error('Error updating customer:', error)
      throw error
    }
  }, [customerId, data, mutate])

  return (
    <CustomerProfileContext.Provider value={{
      ...state,
      customer: data?.customer || null,
      profileData: data || null,
      updateCustomer,
      // ... other actions
    }}>
      {children}
    </CustomerProfileContext.Provider>
  )
}
```

### 6.2 Activity Management Hook

```typescript
// hooks/useActivityManagement.ts
export function useActivityManagement(customerId: string) {
  const [activities, setActivities] = useState<Activity[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    hasMore: false
  })

  const fetchActivities = useCallback(async (filters?: ActivityFilters) => {
    setIsLoading(true)
    try {
      const queryParams = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...filters
      })

      const response = await fetch(`/api/customers/${customerId}/activities?${queryParams}`)
      const data = await response.json()

      setActivities(prev =>
        pagination.page === 1 ? data.activities : [...prev, ...data.activities]
      )
      setPagination(data.pagination)
    } catch (error) {
      console.error('Error fetching activities:', error)
    } finally {
      setIsLoading(false)
    }
  }, [customerId, pagination.page, pagination.limit])

  const addActivity = useCallback(async (activityData: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const response = await fetch(`/api/customers/${customerId}/activities`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...CSRFClientHelper.addTokenToHeaders()
        },
        body: JSON.stringify(activityData)
      })

      if (!response.ok) throw new Error('Failed to create activity')

      const newActivity = await response.json()
      setActivities(prev => [newActivity, ...prev])

      return newActivity
    } catch (error) {
      console.error('Error creating activity:', error)
      throw error
    }
  }, [customerId])

  return {
    activities,
    isLoading,
    pagination,
    fetchActivities,
    addActivity,
    loadMore: () => setPagination(prev => ({ ...prev, page: prev.page + 1 }))
  }
}
```

## 7. Responsive Design Implementation

### 7.1 Breakpoint Strategy

```typescript
// Design tokens for responsive breakpoints
const breakpoints = {
  sm: '640px',   // Mobile landscape
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Large desktop
  '2xl': '1536px' // Extra large desktop
}

// Responsive grid layouts
const responsiveLayouts = {
  overview: {
    mobile: 'grid-cols-1',
    tablet: 'md:grid-cols-2',
    desktop: 'lg:grid-cols-3'
  },
  policies: {
    mobile: 'grid-cols-1',
    tablet: 'md:grid-cols-2',
    desktop: 'lg:grid-cols-3 xl:grid-cols-4'
  },
  financialCards: {
    mobile: 'grid-cols-1',
    tablet: 'md:grid-cols-2',
    desktop: 'lg:grid-cols-4'
  }
}
```

### 7.2 Mobile-First Component Design

```typescript
// components/customer/responsive/MobileCustomerHeader.tsx
export function MobileCustomerHeader({ customer }: { customer: Customer }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BackButton />
            <div className="flex items-center space-x-3">
              <img
                src={customer.avatar || '/default-avatar.png'}
                alt={customer.name}
                className="w-10 h-10 rounded-xl"
              />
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

// Responsive Tab Navigation
export function ResponsiveTabNavigation({ tabs, activeTab, onTabChange }: TabNavigationProps) {
  return (
    <>
      {/* Desktop Tab Navigation */}
      <div className="hidden md:block border-b border-gray-200 bg-white">
        <nav className="flex space-x-8 px-6">
          {tabs.map((tab) => (
            <TabButton key={tab.id} tab={tab} isActive={activeTab === tab.id} onClick={() => onTabChange(tab.id)} />
          ))}
        </nav>
      </div>

      {/* Mobile Tab Navigation - Horizontal Scroll */}
      <div className="md:hidden border-b border-gray-200 bg-white">
        <nav className="flex space-x-4 px-4 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                flex-shrink-0 flex items-center space-x-2 px-4 py-3 text-sm font-medium rounded-t-lg
                ${activeTab === tab.id
                  ? 'text-purple-700 border-b-2 border-purple-700 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-900'
                }
              `}
            >
              <Icon name={tab.icon} size="sm" />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="ml-1 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </>
  )
}
```

## 8. Error Handling & Validation

### 8.1 Error Boundary Implementation

```typescript
// components/customer/CustomerProfileErrorBoundary.tsx
interface CustomerProfileErrorBoundaryState {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
}

export class CustomerProfileErrorBoundary extends Component<
  { children: ReactNode; customerId: string },
  CustomerProfileErrorBoundaryState
> {
  constructor(props: { children: ReactNode; customerId: string }) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error: Error): CustomerProfileErrorBoundaryState {
    return { hasError: true, error, errorInfo: null }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Customer Profile Error:', error, errorInfo)

    // Log error to monitoring service
    logError('customer-profile-error', {
      customerId: this.props.customerId,
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack
    })

    this.setState({ errorInfo })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md w-full text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="exclamation-triangle" className="text-red-600 text-2xl" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Something went wrong</h2>
            <p className="text-gray-600 mb-6">
              We encountered an error while loading the customer profile. Please try refreshing the page.
            </p>
            <div className="space-y-3">
              <Button onClick={() => window.location.reload()} className="w-full">
                Refresh Page
              </Button>
              <Button variant="outline" onClick={() => window.history.back()} className="w-full">
                Go Back
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
```

### 8.2 Input Validation & Form Handling

```typescript
// lib/validation/customer-validation.ts
import { z } from 'zod'

export const customerUpdateSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long'),
  email: z.string().email('Invalid email format'),
  phone: z.string().regex(/^\+?[\d\s\-\(\)]+$/, 'Invalid phone format'),
  dateOfBirth: z.date().max(new Date(), 'Date of birth cannot be in the future'),
  address: z.object({
    street: z.string().min(5, 'Street address required'),
    city: z.string().min(2, 'City required'),
    state: z.string().min(2, 'State required'),
    zipCode: z.string().regex(/^\d{5,6}$/, 'Invalid zip code'),
    country: z.string().min(2, 'Country required')
  }),
  demographics: z.object({
    gender: z.enum(['male', 'female', 'other']),
    maritalStatus: z.enum(['single', 'married', 'divorced', 'widowed']),
    occupation: z.string().min(2, 'Occupation required'),
    annualIncome: z.number().min(0, 'Income must be positive')
  }).optional()
})

export const activityCreateSchema = z.object({
  type: z.enum(['call', 'email', 'meeting', 'sms', 'whatsapp', 'claim', 'payment', 'renewal', 'quote']),
  channel: z.enum(['phone', 'email', 'in-person', 'video-call', 'chat', 'system']),
  subject: z.string().min(5, 'Subject required').max(200, 'Subject too long'),
  description: z.string().min(10, 'Description required').max(1000, 'Description too long'),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  scheduledAt: z.date().optional(),
  duration: z.number().min(1).max(480).optional() // 1-480 minutes
})

// Form validation hook
export function useFormValidation<T>(schema: z.ZodSchema<T>) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isValid, setIsValid] = useState(false)

  const validate = useCallback((data: unknown): data is T => {
    try {
      schema.parse(data)
      setErrors({})
      setIsValid(true)
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {}
        error.errors.forEach((err) => {
          const path = err.path.join('.')
          fieldErrors[path] = err.message
        })
        setErrors(fieldErrors)
      }
      setIsValid(false)
      return false
    }
  }, [schema])

  return { errors, isValid, validate, clearErrors: () => setErrors({}) }
}
```

## 9. Performance Optimization

### 9.1 Code Splitting & Lazy Loading

```typescript
// Lazy load heavy components
const PremiumPaymentChart = lazy(() => import('./charts/PremiumPaymentChart'))
const PolicyDocumentViewer = lazy(() => import('./documents/PolicyDocumentViewer'))
const ProductRecommendationModal = lazy(() => import('./modals/ProductRecommendationModal'))

// Component with loading fallback
export function LazyChartWrapper({ policies }: { policies: Policy[] }) {
  return (
    <Suspense fallback={
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    }>
      <PremiumPaymentChart policies={policies} />
    </Suspense>
  )
}
```

### 9.2 Data Caching Strategy

```typescript
// SWR configuration for customer data
export const customerSWRConfig = {
  revalidateOnFocus: false,
  revalidateOnReconnect: true,
  dedupingInterval: 30000, // 30 seconds
  errorRetryCount: 3,
  errorRetryInterval: 5000,
  loadingTimeout: 10000,
  onError: (error: Error) => {
    console.error('Customer data fetch error:', error)
    toast.error('Failed to load customer data')
  }
}

// Optimistic updates for better UX
export function useOptimisticCustomerUpdate(customerId: string) {
  const { data, mutate } = useSWR(`/api/customers/${customerId}`, fetcher, customerSWRConfig)

  const updateCustomerOptimistic = useCallback(async (updates: Partial<Customer>) => {
    // Optimistically update the UI
    const optimisticData = {
      ...data,
      customer: { ...data.customer, ...updates }
    }

    mutate(optimisticData, false) // Don't revalidate immediately

    try {
      // Make the actual API call
      const response = await fetch(`/api/customers/${customerId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...CSRFClientHelper.addTokenToHeaders()
        },
        body: JSON.stringify(updates)
      })

      if (!response.ok) throw new Error('Update failed')

      const updatedData = await response.json()
      mutate(updatedData) // Update with server response

      return updatedData
    } catch (error) {
      // Revert optimistic update on error
      mutate(data)
      throw error
    }
  }, [customerId, data, mutate])

  return { updateCustomerOptimistic }
}
```

## 10. Testing Requirements

### 10.1 Unit Testing Specifications

```typescript
// __tests__/components/customer/CustomerHeader.test.tsx
describe('CustomerHeader Component', () => {
  const mockCustomer: Customer = {
    id: 'cust-001',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    // ... other required fields
  }

  it('renders customer information correctly', () => {
    render(
      <CustomerHeader
        customer={mockCustomer}
        onEditProfile={jest.fn()}
        onGenerateQuote={jest.fn()}
        onContact={jest.fn()}
      />
    )

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
    expect(screen.getByText('+1234567890')).toBeInTheDocument()
  })

  it('calls action handlers when buttons are clicked', () => {
    const mockEditProfile = jest.fn()
    const mockGenerateQuote = jest.fn()
    const mockContact = jest.fn()

    render(
      <CustomerHeader
        customer={mockCustomer}
        onEditProfile={mockEditProfile}
        onGenerateQuote={mockGenerateQuote}
        onContact={mockContact}
      />
    )

    fireEvent.click(screen.getByText('Edit Profile'))
    expect(mockEditProfile).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByText('Generate Quote'))
    expect(mockGenerateQuote).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByText('Contact'))
    expect(mockContact).toHaveBeenCalledTimes(1)
  })

  it('displays customer status badge correctly', () => {
    const activeCustomer = { ...mockCustomer, status: 'active' as const }
    render(<CustomerHeader customer={activeCustomer} onEditProfile={jest.fn()} onGenerateQuote={jest.fn()} onContact={jest.fn()} />)

    expect(screen.getByText('Active Customer')).toBeInTheDocument()
    expect(screen.getByText('Active Customer')).toHaveClass('bg-green-100', 'text-green-700')
  })
})
```

### 10.2 Integration Testing

```typescript
// __tests__/api/customers/[id].test.ts
describe('/api/customers/[id] API Endpoint', () => {
  beforeEach(() => {
    // Setup test database state
    setupTestDatabase()
  })

  afterEach(() => {
    // Cleanup test data
    cleanupTestDatabase()
  })

  describe('GET /api/customers/[id]', () => {
    it('returns customer profile data for authenticated user', async () => {
      const { req, res } = createMocks({
        method: 'GET',
        headers: {
          cookie: 'session=valid-session-token'
        }
      })

      await handler(req, res)

      expect(res._getStatusCode()).toBe(200)
      const data = JSON.parse(res._getData())
      expect(data).toHaveProperty('customer')
      expect(data).toHaveProperty('policies')
      expect(data).toHaveProperty('financialSummary')
      expect(data).toHaveProperty('recentActivities')
    })

    it('returns 401 for unauthenticated requests', async () => {
      const { req, res } = createMocks({
        method: 'GET'
      })

      await handler(req, res)

      expect(res._getStatusCode()).toBe(401)
      expect(JSON.parse(res._getData())).toEqual({
        error: 'Authentication required'
      })
    })

    it('returns 403 for users without customer access permission', async () => {
      const { req, res } = createMocks({
        method: 'GET',
        headers: {
          cookie: 'session=limited-user-session'
        }
      })

      await handler(req, res)

      expect(res._getStatusCode()).toBe(403)
    })

    it('applies rate limiting correctly', async () => {
      // Make multiple requests rapidly
      const requests = Array.from({ length: 101 }, () =>
        createMocks({
          method: 'GET',
          headers: {
            cookie: 'session=valid-session-token',
            'x-forwarded-for': '192.168.1.1'
          }
        })
      )

      const responses = await Promise.all(
        requests.map(({ req, res }) => handler(req, res))
      )

      // Last request should be rate limited
      expect(responses[100]._getStatusCode()).toBe(429)
    })
  })
})
```

### 10.3 E2E Testing with Playwright

```typescript
// e2e/customer-profile.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Customer Profile Page', () => {
  test.beforeEach(async ({ page }) => {
    // Login as agent user
    await page.goto('/login')
    await page.fill('[data-testid="email"]', 'agent@scbtechx.io')
    await page.fill('[data-testid="password"]', 'password123')
    await page.click('[data-testid="login-button"]')
    await expect(page).toHaveURL('/dashboard')
  })

  test('displays customer profile information correctly', async ({ page }) => {
    await page.goto('/customers/cust-001')

    // Check customer header
    await expect(page.locator('[data-testid="customer-name"]')).toContainText('Sarah Johnson')
    await expect(page.locator('[data-testid="customer-email"]')).toContainText('sarah.johnson@email.com')
    await expect(page.locator('[data-testid="customer-phone"]')).toContainText('+91 98765 43210')

    // Check status badge
    await expect(page.locator('[data-testid="customer-status"]')).toContainText('Active Customer')
  })

  test('navigates between tabs correctly', async ({ page }) => {
    await page.goto('/customers/cust-001')

    // Click on Policies tab
    await page.click('[data-testid="tab-policies"]')
    await expect(page.locator('[data-testid="policies-content"]')).toBeVisible()
    await expect(page).toHaveURL('/customers/cust-001?tab=policies')

    // Click on Activity tab
    await page.click('[data-testid="tab-activity"]')
    await expect(page.locator('[data-testid="activity-timeline"]')).toBeVisible()
    await expect(page).toHaveURL('/customers/cust-001?tab=activity')
  })

  test('opens product recommendation modal', async ({ page }) => {
    await page.goto('/customers/cust-001?tab=recommendations')

    // Click on a recommendation
    await page.click('[data-testid="recommendation-card"]:first-child')

    // Check modal opens
    await expect(page.locator('[data-testid="product-modal"]')).toBeVisible()
    await expect(page.locator('[data-testid="product-title"]')).toBeVisible()
    await expect(page.locator('[data-testid="product-benefits"]')).toBeVisible()
  })

  test('responsive design works on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 }) // iPhone SE
    await page.goto('/customers/cust-001')

    // Check mobile header
    await expect(page.locator('[data-testid="mobile-customer-header"]')).toBeVisible()

    // Check mobile tab navigation
    await expect(page.locator('[data-testid="mobile-tab-nav"]')).toBeVisible()

    // Test horizontal scroll on tabs
    await page.locator('[data-testid="mobile-tab-nav"]').scrollIntoViewIfNeeded()
  })
})
```

## 11. Implementation Guidelines

### 11.1 Development Workflow

1. **Setup Phase**
   - Create feature branch: `feature/customer-profile-page`
   - Set up component directory structure under `src/components/customer/`
   - Create API routes under `src/app/api/customers/`
   - Add data models to `src/lib/data/interfaces.ts`

2. **Implementation Order**
   - Start with data models and API endpoints
   - Implement basic layout and routing
   - Build core components (header, tabs, cards)
   - Add state management and data fetching
   - Implement responsive design
   - Add error handling and validation
   - Write tests and documentation

3. **Code Review Checklist**
   - [ ] Follows existing design system patterns
   - [ ] Implements proper error handling
   - [ ] Includes comprehensive TypeScript types
   - [ ] Has responsive design implementation
   - [ ] Includes unit and integration tests
   - [ ] Follows security best practices
   - [ ] Optimized for performance
   - [ ] Accessible (ARIA labels, keyboard navigation)

### 11.2 Security Considerations

- **Data Access Control**: Implement row-level security to ensure agents can only access customers assigned to them
- **Input Sanitization**: All user inputs must be validated and sanitized before processing
- **CSRF Protection**: All state-changing operations require CSRF tokens
- **Rate Limiting**: Implement appropriate rate limits for API endpoints
- **Audit Logging**: Log all customer data access and modifications
- **Data Encryption**: Ensure sensitive customer data is encrypted at rest and in transit

### 11.3 Performance Targets

- **Initial Page Load**: < 2 seconds on 3G connection
- **Tab Switching**: < 200ms transition time
- **API Response Time**: < 500ms for customer profile data
- **Bundle Size**: Customer profile components < 100KB gzipped
- **Lighthouse Score**: > 90 for Performance, Accessibility, Best Practices, SEO

## 12. Deployment & Monitoring

### 12.1 Environment Configuration

```typescript
// Environment-specific configurations
const customerProfileConfig = {
  development: {
    apiBaseUrl: 'http://localhost:3000/api',
    enableDebugMode: true,
    cacheTimeout: 10000, // 10 seconds
    rateLimitRequests: 1000
  },
  staging: {
    apiBaseUrl: 'https://staging-api.scbtechx.io/api',
    enableDebugMode: false,
    cacheTimeout: 30000, // 30 seconds
    rateLimitRequests: 500
  },
  production: {
    apiBaseUrl: 'https://api.scbtechx.io/api',
    enableDebugMode: false,
    cacheTimeout: 60000, // 1 minute
    rateLimitRequests: 100
  }
}
```

### 12.2 Monitoring & Analytics

- **Error Tracking**: Implement Sentry for error monitoring and alerting
- **Performance Monitoring**: Use Web Vitals to track Core Web Vitals metrics
- **User Analytics**: Track user interactions with customer profiles
- **API Monitoring**: Monitor API response times and error rates
- **Security Monitoring**: Alert on suspicious access patterns or failed authentication attempts

This technical specification provides a comprehensive foundation for implementing the Customer Profile Page feature with modern React/Next.js patterns, robust security, optimal performance, and maintainable code structure.
