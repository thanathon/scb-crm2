# Lead Management Page - Technical Specification

## 1. Overview

This document provides comprehensive technical specifications for implementing the Lead Management page feature in the SCBx Insurance Broker CRM system. The feature enables agents to efficiently manage, filter, sort, and track leads through a modern, responsive interface with advanced filtering capabilities, bulk actions, and detailed lead information display.

## 2. Architecture Overview

### 2.1 Component Structure
```
/leads
├── LeadManagementLayout (Main Layout)
├── LeadInboxHeader (Header with metrics and actions)
├── LeadFiltersSection (Advanced filtering and sorting)
├── BulkActionsBar (Multi-select operations)
├── LeadListTable (Main data table)
├── LeadDetailModal (Lead detail view)
├── NewLeadModal (Create new lead)
├── ImportLeadsModal (Bulk import functionality)
└── ExportDataModal (Export functionality)

/leads/[leadId]
├── LeadDetailLayout (Individual lead page)
├── LeadDetailHeader (Lead info and actions)
├── LeadDetailTabs (Tabbed content area)
│   ├── OverviewTab
│   ├── ActivityTab
│   ├── NotesTab
│   └── DocumentsTab
└── LeadActionsSidebar (Quick actions panel)
```

### 2.2 Data Flow Architecture
```
Client Request → Next.js Route → API Middleware → Lead Service → Lead Repository → JSON/Database
```

### 2.3 Routing Structure
```
/leads                    - Main lead management page
/leads/[leadId]          - Individual lead detail page
/leads/new               - Create new lead page (optional)
/leads/import            - Bulk import page (optional)
```

## 3. Data Models & Interfaces

### 3.1 Core Data Models

```typescript
// Lead Data Model
interface Lead {
  id: string
  customerId?: string // Optional - may not have customer record yet
  customerInfo: {
    name: string
    email: string
    phone: string
    age?: number
    location?: string
    avatar?: string
  }
  campaign: {
    id: string
    name: string
    source: 'website' | 'referral' | 'social-media' | 'direct-sales' | 'phone' | 'email'
    type: string
    color: string
  }
  status: {
    value: 'new' | 'contacted' | 'in-progress' | 'quoted' | 'nurture' | 'closed-won' | 'closed-lost'
    label: string
    updatedAt: Date
    updatedBy: string
  }
  priority: {
    value: 'high' | 'medium' | 'low'
    label: string
    score: number // 1-5 rating
  }
  estimatedValue: {
    amount: number
    currency: string
    frequency: 'monthly' | 'quarterly' | 'annually'
    category: 'high-value' | 'medium-value' | 'low-value'
  }
  productInterest: {
    productId: string
    productName: string
    productType: 'life' | 'health' | 'auto' | 'home' | 'travel' | 'business'
  }
  assignedTo: {
    agentId: string
    agentName: string
    assignedAt: Date
    assignmentMethod: 'manual' | 'round-robin' | 'auto'
  }
  lastActivity: {
    type: 'call' | 'email' | 'meeting' | 'sms' | 'quote' | 'system'
    description: string
    completedAt: Date
    outcome?: string
    duration?: number
  }
  nextAction: {
    type: 'call' | 'email' | 'meeting' | 'quote' | 'follow-up'
    description: string
    dueDate: Date
    priority: 'urgent' | 'high' | 'medium' | 'low'
    status: 'pending' | 'overdue' | 'completed' | 'cancelled'
  }
  tags: string[]
  notes: string
  createdAt: Date
  updatedAt: Date
  createdBy: string
  lastContactedAt?: Date
  conversionProbability?: number // 0-100%
  leadScore?: number // Calculated score based on various factors
}

// Lead List Response
interface LeadListResponse {
  leads: Lead[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasMore: boolean
  }
  filters: LeadFilters
  summary: {
    totalActive: number
    highPriority: number
    overdue: number
    convertedThisMonth: number
    conversionRate: number
  }
}

// Lead Filters
interface LeadFilters {
  campaign?: string[]
  status?: string[]
  priority?: string[]
  assignedTo?: string[]
  dateRange?: {
    start: Date
    end: Date
    type: 'created' | 'updated' | 'lastContact' | 'nextAction'
  }
  productType?: string[]
  valueRange?: {
    min: number
    max: number
  }
  tags?: string[]
  search?: string
  sortBy: 'newest' | 'oldest' | 'priority' | 'value' | 'lastActivity' | 'nextAction'
  sortOrder: 'asc' | 'desc'
}

// Bulk Action Request
interface BulkActionRequest {
  leadIds: string[]
  action: 'assign' | 'updateStatus' | 'addTags' | 'sendEmail' | 'archive' | 'delete'
  payload: {
    assignedTo?: string
    status?: string
    tags?: string[]
    emailTemplate?: string
    reason?: string
  }
}
```

### 3.2 Lead Activity Model

```typescript
// Lead Activity Data Model
interface LeadActivity {
  id: string
  leadId: string
  customerId?: string
  type: 'call' | 'email' | 'meeting' | 'sms' | 'whatsapp' | 'quote' | 'status-change' | 'note' | 'document'
  channel: 'phone' | 'email' | 'in-person' | 'video-call' | 'chat' | 'system'
  subject: string
  description: string
  outcome?: 'successful' | 'no-answer' | 'callback-requested' | 'follow-up-needed' | 'completed' | 'interested' | 'not-interested'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show'
  scheduledAt?: Date
  completedAt?: Date
  duration?: number // in minutes
  participants: string[] // user IDs
  attachments: ActivityAttachment[]
  followUpRequired: boolean
  followUpDate?: Date
  metadata: {
    previousStatus?: string
    newStatus?: string
    quoteAmount?: number
    callRecording?: string
    emailOpened?: boolean
    emailClicked?: boolean
  }
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

interface ActivityAttachment {
  id: string
  name: string
  type: string
  size: number
  url: string
  uploadedAt: Date
  uploadedBy: string
}
```

## 4. API Endpoints Specification

### 4.1 Lead Management Endpoints

```typescript
// GET /api/leads - Get paginated list of leads with filtering
export interface GetLeadsRequest {
  query?: {
    page?: number
    limit?: number
    campaign?: string
    status?: string
    priority?: string
    assignedTo?: string
    search?: string
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
    dateFrom?: string
    dateTo?: string
    productType?: string
    minValue?: number
    maxValue?: number
    tags?: string
  }
}

export interface GetLeadsResponse {
  success: boolean
  data: LeadListResponse
  message?: string
}

// GET /api/leads/[id] - Get individual lead details
export interface GetLeadRequest {
  params: { id: string }
  query?: {
    include?: ('activities' | 'customer' | 'documents')[]
  }
}

export interface GetLeadResponse {
  success: boolean
  data: {
    lead: Lead
    activities?: LeadActivity[]
    customer?: Customer
    documents?: Document[]
    relatedLeads?: Lead[]
  }
  message?: string
}

// PUT /api/leads/[id] - Update lead information
export interface UpdateLeadRequest {
  params: { id: string }
  body: {
    status?: string
    priority?: string
    assignedTo?: string
    estimatedValue?: number
    productInterest?: string
    nextAction?: {
      type: string
      description: string
      dueDate: Date
    }
    tags?: string[]
    notes?: string
  }
}

// POST /api/leads - Create new lead
export interface CreateLeadRequest {
  body: {
    customerInfo: {
      name: string
      email: string
      phone: string
      age?: number
      location?: string
    }
    campaignId: string
    productInterest: string
    estimatedValue?: number
    priority?: string
    assignedTo?: string
    source: string
    notes?: string
    tags?: string[]
  }
}

// POST /api/leads/bulk-action - Perform bulk actions on multiple leads
export interface BulkActionLeadsRequest {
  body: BulkActionRequest
}

// POST /api/leads/import - Import leads from file
export interface ImportLeadsRequest {
  body: {
    file: File
    campaignId: string
    assignmentMethod: 'manual' | 'round-robin'
    assignedTo?: string
    defaultPriority?: string
    mapping: {
      name: string
      email: string
      phone: string
      [key: string]: string
    }
  }
}

// GET /api/leads/export - Export leads data
export interface ExportLeadsRequest {
  query?: {
    format: 'csv' | 'xlsx' | 'json'
    filters?: string // JSON stringified filters
    fields?: string[] // Specific fields to export
  }
}
```

### 4.2 Lead Activity Endpoints

```typescript
// GET /api/leads/[id]/activities - Get lead activities
export interface GetLeadActivitiesRequest {
  params: { id: string }
  query?: {
    page?: number
    limit?: number
    type?: string
    dateFrom?: string
    dateTo?: string
  }
}

// POST /api/leads/[id]/activities - Create new activity
export interface CreateLeadActivityRequest {
  params: { id: string }
  body: {
    type: string
    subject: string
    description: string
    scheduledAt?: Date
    followUpRequired?: boolean
    followUpDate?: Date
  }
}
```

## 5. Component Specifications

### 5.1 Lead Management Page Layout

```typescript
// Main Lead Management Page Component
interface LeadManagementPageProps {
  initialData?: LeadListResponse
  userPermissions: Permission[]
}

// Component Structure:
const LeadManagementPage: React.FC<LeadManagementPageProps> = ({
  initialData,
  userPermissions
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <LeadInboxHeader />
      <div className="flex">
        <LeadSidebar />
        <main className="flex-1 p-6 space-y-6">
          <LeadMetricsCards />
          <LeadFiltersSection />
          <BulkActionsBar />
          <LeadListTable />
        </main>
      </div>
    </div>
  )
}
```

### 5.2 Lead Inbox Header Component

```typescript
interface LeadInboxHeaderProps {
  totalLeads: number
  onNewLead: () => void
  onImportLeads: () => void
  onExportData: () => void
  onSearch: (query: string) => void
}

// Features:
// - Brand logo and navigation
// - Action buttons (New Lead, Import, Export)
// - Global search functionality
// - User profile dropdown
// - Notification bell with badge
```

### 5.3 Lead Metrics Cards Component

```typescript
interface LeadMetricsCardsProps {
  metrics: {
    totalActive: number
    highPriority: number
    overdue: number
    convertedThisMonth: number
    conversionRate: number
    todayChange: number
  }
}

// Metrics Cards:
// 1. Total Active Leads (124, +12 today)
// 2. High Priority Leads (18, urgent follow-ups)
// 3. Overdue Actions (7, pending actions)
// 4. Converted This Month (47, 68% rate)
```

### 5.4 Lead Filters Section Component

```typescript
interface LeadFiltersSectionProps {
  filters: LeadFilters
  onFiltersChange: (filters: LeadFilters) => void
  onClearFilters: () => void
  campaigns: Campaign[]
  agents: User[]
  productTypes: string[]
}

// Filter Options:
// - Campaign dropdown (All Campaigns, Health Insurance, Motor, etc.)
// - Status dropdown (All Status, New, Contacted, In Progress, etc.)
// - Priority dropdown (All Priority, High, Medium, Low)
// - Date range picker (Today, Yesterday, This Week, This Month, Custom)
// - Assigned agent dropdown
// - Product type filter
// - Value range slider
// - Tag filter
// - Advanced filters modal

// Sorting Options:
// - Newest First / Oldest First
// - Priority (High to Low)
// - Value (High to Low)
// - Last Activity
// - Next Action Due
```

### 5.5 Lead List Table Component

```typescript
interface LeadListTableProps {
  leads: Lead[]
  selectedLeads: string[]
  onLeadSelect: (leadId: string) => void
  onSelectAll: (selected: boolean) => void
  onLeadClick: (leadId: string) => void
  onStatusChange: (leadId: string, status: string) => void
  onPriorityChange: (leadId: string, priority: string) => void
  sortConfig: {
    field: string
    direction: 'asc' | 'desc'
  }
  onSort: (field: string) => void
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  onPageChange: (page: number) => void
}

// Table Columns:
// 1. Checkbox (for bulk selection)
// 2. Lead Details (Name, Phone, Email, Age, Location, Tags)
// 3. Campaign Source (Campaign name, source type, created date)
// 4. Status (Current status with color coding)
// 5. Priority (Priority level with star rating)
// 6. Estimated Value (Annual premium, value category)
// 7. Last Activity (Activity type, date, outcome)
// 8. Next Action (Action type, due date, status)
// 9. Actions (Call, Email, View, More options)

// Row Features:
// - Clickable lead names navigate to /leads/[leadId]
// - Color-coded left border based on priority
// - Hover effects and transitions
// - Inline status/priority editing
// - Quick action buttons
```

### 5.6 Bulk Actions Bar Component

```typescript
interface BulkActionsBarProps {
  selectedCount: number
  totalCount: number
  onSelectAll: (selected: boolean) => void
  onBulkAction: (action: string, payload?: any) => void
  availableActions: BulkAction[]
}

interface BulkAction {
  id: string
  label: string
  icon: string
  color: string
  bgColor: string
  requiresPayload: boolean
  payloadType?: 'agent' | 'status' | 'tags' | 'email-template'
}

// Bulk Actions:
// - Assign to Agent
// - Update Status
// - Add Tags
// - Send Email
// - Archive
// - Delete (with confirmation)
```

### 5.7 Lead Detail Page Components

```typescript
// Lead Detail Page Layout
interface LeadDetailPageProps {
  leadId: string
  initialData?: {
    lead: Lead
    activities: LeadActivity[]
    customer?: Customer
    documents?: Document[]
  }
}

// Lead Detail Header
interface LeadDetailHeaderProps {
  lead: Lead
  onStatusChange: (status: string) => void
  onPriorityChange: (priority: string) => void
  onAssignmentChange: (agentId: string) => void
  onEdit: () => void
  onDelete: () => void
}

// Lead Detail Tabs
interface LeadDetailTabsProps {
  lead: Lead
  activities: LeadActivity[]
  onActivityAdd: (activity: Partial<LeadActivity>) => void
  onNoteAdd: (note: string) => void
  onDocumentUpload: (file: File) => void
}

// Tab Components:
// 1. Overview Tab - Lead summary, customer info, campaign details
// 2. Activity Tab - Timeline of all activities and interactions
// 3. Notes Tab - Internal notes and comments
// 4. Documents Tab - Uploaded files and attachments
```

## 6. State Management

### 6.1 Lead Management State

```typescript
// Lead List State
interface LeadListState {
  leads: Lead[]
  loading: boolean
  error: string | null
  filters: LeadFilters
  selectedLeads: string[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  sortConfig: {
    field: string
    direction: 'asc' | 'desc'
  }
  metrics: {
    totalActive: number
    highPriority: number
    overdue: number
    convertedThisMonth: number
    conversionRate: number
  }
}

// Lead Detail State
interface LeadDetailState {
  lead: Lead | null
  activities: LeadActivity[]
  loading: boolean
  error: string | null
  activeTab: 'overview' | 'activity' | 'notes' | 'documents'
  editMode: boolean
}

// Actions
type LeadAction =
  | { type: 'FETCH_LEADS_START' }
  | { type: 'FETCH_LEADS_SUCCESS'; payload: LeadListResponse }
  | { type: 'FETCH_LEADS_ERROR'; payload: string }
  | { type: 'UPDATE_FILTERS'; payload: Partial<LeadFilters> }
  | { type: 'SELECT_LEAD'; payload: string }
  | { type: 'SELECT_ALL_LEADS'; payload: boolean }
  | { type: 'UPDATE_LEAD_STATUS'; payload: { leadId: string; status: string } }
  | { type: 'BULK_ACTION_SUCCESS'; payload: { action: string; leadIds: string[] } }
```

### 6.2 Custom Hooks

```typescript
// Lead Management Hook
export const useLeadManagement = () => {
  const [state, dispatch] = useReducer(leadReducer, initialState)

  const fetchLeads = useCallback(async (filters?: LeadFilters) => {
    // Implementation
  }, [])

  const updateFilters = useCallback((filters: Partial<LeadFilters>) => {
    // Implementation
  }, [])

  const selectLead = useCallback((leadId: string) => {
    // Implementation
  }, [])

  const performBulkAction = useCallback(async (action: BulkActionRequest) => {
    // Implementation
  }, [])

  return {
    ...state,
    fetchLeads,
    updateFilters,
    selectLead,
    performBulkAction
  }
}

// Lead Detail Hook
export const useLeadDetail = (leadId: string) => {
  const [state, dispatch] = useReducer(leadDetailReducer, initialDetailState)

  const fetchLeadDetail = useCallback(async () => {
    // Implementation
  }, [leadId])

  const updateLead = useCallback(async (updates: Partial<Lead>) => {
    // Implementation
  }, [leadId])

  const addActivity = useCallback(async (activity: Partial<LeadActivity>) => {
    // Implementation
  }, [leadId])

  return {
    ...state,
    fetchLeadDetail,
    updateLead,
    addActivity
  }
}
```

## 7. Security & Permissions

### 7.1 Role-Based Access Control

```typescript
// Lead Management Permissions
enum LeadPermission {
  VIEW_LEADS = 'view_leads',
  VIEW_ALL_LEADS = 'view_all_leads', // Can see leads assigned to other agents
  CREATE_LEADS = 'create_leads',
  EDIT_LEADS = 'edit_leads',
  DELETE_LEADS = 'delete_leads',
  ASSIGN_LEADS = 'assign_leads',
  BULK_ACTIONS = 'bulk_actions',
  EXPORT_LEADS = 'export_leads',
  IMPORT_LEADS = 'import_leads',
  VIEW_LEAD_ACTIVITIES = 'view_lead_activities',
  CREATE_LEAD_ACTIVITIES = 'create_lead_activities'
}

// Permission Matrix
const ROLE_PERMISSIONS = {
  agent: [
    LeadPermission.VIEW_LEADS,
    LeadPermission.CREATE_LEADS,
    LeadPermission.EDIT_LEADS,
    LeadPermission.VIEW_LEAD_ACTIVITIES,
    LeadPermission.CREATE_LEAD_ACTIVITIES
  ],
  manager: [
    ...ROLE_PERMISSIONS.agent,
    LeadPermission.VIEW_ALL_LEADS,
    LeadPermission.ASSIGN_LEADS,
    LeadPermission.BULK_ACTIONS,
    LeadPermission.EXPORT_LEADS
  ],
  admin: [
    ...ROLE_PERMISSIONS.manager,
    LeadPermission.DELETE_LEADS,
    LeadPermission.IMPORT_LEADS
  ]
}
```

### 7.2 Data Security

```typescript
// Lead Data Filtering (Server-side)
export const filterLeadsByPermission = (
  leads: Lead[],
  user: User,
  permissions: Permission[]
): Lead[] => {
  // Agents can only see their assigned leads
  if (!permissions.includes(LeadPermission.VIEW_ALL_LEADS)) {
    return leads.filter(lead => lead.assignedTo.agentId === user.id)
  }

  return leads
}

// Sensitive Data Masking
export const maskSensitiveLeadData = (
  lead: Lead,
  permissions: Permission[]
): Lead => {
  const maskedLead = { ...lead }

  // Mask customer contact info for limited permissions
  if (!permissions.includes(LeadPermission.VIEW_LEAD_DETAILS)) {
    maskedLead.customerInfo.phone = maskPhoneNumber(lead.customerInfo.phone)
    maskedLead.customerInfo.email = maskEmail(lead.customerInfo.email)
  }

  return maskedLead
}
```

## 8. Performance Optimization

### 8.1 Data Loading Strategies

```typescript
// Pagination Configuration
const PAGINATION_CONFIG = {
  defaultPageSize: 25,
  maxPageSize: 100,
  prefetchNextPage: true,
  cacheTimeout: 5 * 60 * 1000, // 5 minutes
}

// Virtual Scrolling for Large Lists
interface VirtualScrollConfig {
  itemHeight: number
  containerHeight: number
  overscan: number
  threshold: number
}

// Optimistic Updates
const optimisticUpdateLead = (
  leads: Lead[],
  leadId: string,
  updates: Partial<Lead>
): Lead[] => {
  return leads.map(lead =>
    lead.id === leadId ? { ...lead, ...updates } : lead
  )
}
```

### 8.2 Caching Strategy

```typescript
// React Query Configuration
const leadQueryConfig = {
  staleTime: 2 * 60 * 1000, // 2 minutes
  cacheTime: 10 * 60 * 1000, // 10 minutes
  refetchOnWindowFocus: false,
  refetchOnMount: 'always',
  retry: 3,
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000)
}

// Cache Keys
export const leadQueryKeys = {
  all: ['leads'] as const,
  lists: () => [...leadQueryKeys.all, 'list'] as const,
  list: (filters: LeadFilters) => [...leadQueryKeys.lists(), filters] as const,
  details: () => [...leadQueryKeys.all, 'detail'] as const,
  detail: (id: string) => [...leadQueryKeys.details(), id] as const,
  activities: (id: string) => [...leadQueryKeys.detail(id), 'activities'] as const
}
```

## 9. Responsive Design & Accessibility

### 9.1 Responsive Breakpoints

```typescript
// Tailwind CSS Breakpoints
const BREAKPOINTS = {
  sm: '640px',   // Mobile landscape
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Large desktop
  '2xl': '1536px' // Extra large desktop
}

// Component Responsive Behavior
const ResponsiveLeadTable = {
  mobile: {
    // Stack cards vertically
    layout: 'card',
    columns: ['name', 'status', 'priority'],
    actions: 'dropdown'
  },
  tablet: {
    // Horizontal scroll table
    layout: 'table',
    columns: ['name', 'campaign', 'status', 'priority', 'value'],
    actions: 'inline'
  },
  desktop: {
    // Full table with all columns
    layout: 'table',
    columns: 'all',
    actions: 'inline'
  }
}
```

### 9.2 Accessibility Requirements

```typescript
// ARIA Labels and Roles
const AccessibilityConfig = {
  table: {
    role: 'table',
    'aria-label': 'Lead management table',
    'aria-describedby': 'table-description'
  },
  filters: {
    role: 'search',
    'aria-label': 'Lead filters',
    'aria-expanded': 'false'
  },
  bulkActions: {
    role: 'toolbar',
    'aria-label': 'Bulk actions',
    'aria-describedby': 'bulk-actions-help'
  }
}

// Keyboard Navigation
const KeyboardShortcuts = {
  'Ctrl+N': 'Create new lead',
  'Ctrl+F': 'Focus search',
  'Ctrl+A': 'Select all leads',
  'Escape': 'Clear selection/Close modal',
  'Enter': 'Open lead detail',
  'Space': 'Toggle lead selection',
  'Tab': 'Navigate between elements'
}
```

## 10. Error Handling & Loading States

### 10.1 Error Handling Strategy

```typescript
// Error Types
interface LeadError {
  type: 'network' | 'validation' | 'permission' | 'server' | 'unknown'
  message: string
  code?: string
  details?: any
  retryable: boolean
}

// Error Boundaries
const LeadErrorBoundary: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ErrorBoundary
      fallback={<LeadErrorFallback />}
      onError={(error, errorInfo) => {
        logError('Lead Management Error', error, errorInfo)
      }}
    >
      {children}
    </ErrorBoundary>
  )
}

// Error States
const ErrorStates = {
  networkError: {
    title: 'Connection Error',
    message: 'Unable to load leads. Please check your connection.',
    action: 'Retry',
    icon: 'wifi-off'
  },
  permissionError: {
    title: 'Access Denied',
    message: 'You don\'t have permission to view this content.',
    action: 'Contact Admin',
    icon: 'lock'
  },
  notFound: {
    title: 'Lead Not Found',
    message: 'The requested lead could not be found.',
    action: 'Go Back',
    icon: 'search'
  }
}
```

### 10.2 Loading States

```typescript
// Loading State Components
interface LoadingStateProps {
  type: 'table' | 'card' | 'detail' | 'skeleton'
  count?: number
  message?: string
}

// Loading Skeletons
const LeadTableSkeleton = () => (
  <div className="space-y-4">
    {Array.from({ length: 10 }).map((_, i) => (
      <div key={i} className="animate-pulse">
        <div className="flex items-center space-x-4 p-4">
          <div className="w-12 h-12 bg-gray-200 rounded-2xl"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="h-3 bg-gray-200 rounded w-1/3"></div>
          </div>
          <div className="w-20 h-6 bg-gray-200 rounded-full"></div>
          <div className="w-16 h-6 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    ))}
  </div>
)
```

## 11. Testing Strategy

### 11.1 Unit Tests

```typescript
// Component Tests
describe('LeadListTable', () => {
  it('should render leads correctly', () => {
    const mockLeads = createMockLeads(5)
    render(<LeadListTable leads={mockLeads} {...defaultProps} />)

    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getAllByRole('row')).toHaveLength(6) // 5 leads + header
  })

  it('should handle lead selection', () => {
    const onLeadSelect = jest.fn()
    const mockLeads = createMockLeads(3)

    render(<LeadListTable leads={mockLeads} onLeadSelect={onLeadSelect} {...defaultProps} />)

    const firstCheckbox = screen.getAllByRole('checkbox')[1] // Skip header checkbox
    fireEvent.click(firstCheckbox)

    expect(onLeadSelect).toHaveBeenCalledWith(mockLeads[0].id)
  })

  it('should navigate to lead detail on name click', () => {
    const mockPush = jest.fn()
    jest.spyOn(require('next/navigation'), 'useRouter').mockReturnValue({ push: mockPush })

    const mockLeads = createMockLeads(1)
    render(<LeadListTable leads={mockLeads} {...defaultProps} />)

    const leadName = screen.getByText(mockLeads[0].customerInfo.name)
    fireEvent.click(leadName)

    expect(mockPush).toHaveBeenCalledWith(`/leads/${mockLeads[0].id}`)
  })
})

// API Tests
describe('Lead API', () => {
  it('should fetch leads with filters', async () => {
    const mockLeads = createMockLeads(10)
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, data: { leads: mockLeads } })
    })

    const result = await fetchLeads({ status: 'new', priority: 'high' })

    expect(mockFetch).toHaveBeenCalledWith('/api/leads?status=new&priority=high')
    expect(result.data.leads).toEqual(mockLeads)
  })
})
```

### 11.2 Integration Tests

```typescript
// End-to-End Test Scenarios
describe('Lead Management E2E', () => {
  it('should complete lead management workflow', async () => {
    // 1. Login as agent
    await loginAsAgent()

    // 2. Navigate to leads page
    await page.goto('/leads')

    // 3. Apply filters
    await page.selectOption('[data-testid="status-filter"]', 'new')
    await page.click('[data-testid="apply-filters"]')

    // 4. Select leads
    await page.check('[data-testid="lead-checkbox-1"]')
    await page.check('[data-testid="lead-checkbox-2"]')

    // 5. Perform bulk action
    await page.click('[data-testid="bulk-assign-button"]')
    await page.selectOption('[data-testid="agent-select"]', 'agent-2')
    await page.click('[data-testid="confirm-assign"]')

    // 6. Verify success
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible()
  })

  it('should navigate to lead detail page', async () => {
    await page.goto('/leads')

    // Click on lead name
    await page.click('[data-testid="lead-name-1"]')

    // Verify navigation
    await expect(page).toHaveURL(/\/leads\/lead-1/)
    await expect(page.locator('[data-testid="lead-detail-header"]')).toBeVisible()
  })
})
```

## 12. Implementation Guidelines

### 12.1 File Structure

```
src/
├── app/
│   ├── leads/
│   │   ├── page.tsx                 # Main leads page
│   │   ├── [leadId]/
│   │   │   └── page.tsx            # Lead detail page
│   │   ├── components/
│   │   │   ├── LeadInboxHeader.tsx
│   │   │   ├── LeadMetricsCards.tsx
│   │   │   ├── LeadFiltersSection.tsx
│   │   │   ├── BulkActionsBar.tsx
│   │   │   ├── LeadListTable.tsx
│   │   │   ├── LeadDetailHeader.tsx
│   │   │   ├── LeadDetailTabs.tsx
│   │   │   └── modals/
│   │   │       ├── NewLeadModal.tsx
│   │   │       ├── ImportLeadsModal.tsx
│   │   │       └── ExportDataModal.tsx
│   │   ├── hooks/
│   │   │   ├── useLeadManagement.ts
│   │   │   ├── useLeadDetail.ts
│   │   │   └── useLeadFilters.ts
│   │   ├── services/
│   │   │   ├── leadService.ts
│   │   │   └── leadActivityService.ts
│   │   └── types/
│   │       ├── lead.ts
│   │       └── leadActivity.ts
│   └── api/
│       └── leads/
│           ├── route.ts              # GET, POST /api/leads
│           ├── [id]/
│           │   ├── route.ts         # GET, PUT, DELETE /api/leads/[id]
│           │   └── activities/
│           │       └── route.ts     # Lead activities API
│           ├── bulk-action/
│           │   └── route.ts         # Bulk operations
│           ├── import/
│           │   └── route.ts         # Import leads
│           └── export/
│               └── route.ts         # Export leads
├── lib/
│   ├── data/
│   │   ├── repositories/
│   │   │   ├── leadRepository.ts
│   │   │   └── leadActivityRepository.ts
│   │   └── seeds/
│   │       ├── leads.json
│   │       └── leadActivities.json
│   └── services/
│       ├── leadManagementService.ts
│       └── leadAnalyticsService.ts
└── components/
    └── ui/
        ├── DataTable.tsx
        ├── FilterDropdown.tsx
        ├── BulkActionButton.tsx
        └── StatusBadge.tsx
```

### 12.2 Development Phases

```typescript
// Phase 1: Core Lead Management (Week 1-2)
const Phase1Tasks = [
  'Set up basic lead data models and interfaces',
  'Implement lead list API endpoint with filtering',
  'Create lead list table component with sorting',
  'Add basic filtering (status, priority, campaign)',
  'Implement lead detail page with navigation',
  'Add CRUD operations for leads'
]

// Phase 2: Advanced Features (Week 3-4)
const Phase2Tasks = [
  'Implement bulk actions functionality',
  'Add advanced filtering and search',
  'Create lead activity tracking',
  'Implement lead assignment logic',
  'Add export/import functionality',
  'Integrate with existing auth and permissions'
]

// Phase 3: Polish & Optimization (Week 5)
const Phase3Tasks = [
  'Add loading states and error handling',
  'Implement responsive design',
  'Add accessibility features',
  'Performance optimization',
  'Write comprehensive tests',
  'Documentation and deployment'
]
```

This technical specification provides a comprehensive foundation for implementing the Lead Management page feature, ensuring consistency with the existing codebase architecture, design system, and security patterns while delivering a production-ready solution for efficient lead management in the SCBx Insurance CRM system.
