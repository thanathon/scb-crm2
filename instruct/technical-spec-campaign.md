# Campaign Management Page - Technical Specification

## 1. Overview

This document provides comprehensive technical specifications for implementing the Campaign Management Page feature in the SCBx Insurance Broker CRM system. The feature enables agents to view, manage, and track marketing campaigns through a modern, responsive interface with card-based layouts and detailed modal views.

## 2. Architecture Overview

### 2.1 Component Structure
```
/campaigns
├── CampaignLayout (Main Layout)
├── CampaignHeader (Page Header with Filters)
├── CampaignGrid (Card Grid Layout)
│   ├── CampaignCard (Individual Campaign Card)
│   └── MonthlyCampaignCard (Special Monthly Campaign Card)
├── CampaignModal (Campaign Detail Modal)
│   ├── CampaignDetails (Campaign Information)
│   ├── CampaignMetrics (Performance Metrics)
│   ├── CampaignActions (Action Buttons)
│   └── CampaignTimeline (Activity Timeline)
└── CampaignFilters (Filter Controls)
```

### 2.2 Data Flow Architecture
```
Client Request → Next.js Route → API Middleware → Service Layer → Repository → JSON/Database
```

## 3. Data Models & Interfaces

### 3.1 Core Data Models

```typescript
// Campaign Data Model
interface Campaign {
  id: string
  name: string
  description: string
  type: 'monthly' | 'seasonal' | 'product' | 'retention' | 'acquisition'
  status: 'active' | 'inactive' | 'draft' | 'completed' | 'paused'
  priority: 'high' | 'medium' | 'low'
  targetAudience: {
    demographics: {
      ageRange: { min: number; max: number }
      gender: string[]
      incomeRange: { min: number; max: number }
      location: string[]
    }
    customerSegments: string[]
    existingCustomers: boolean
    newProspects: boolean
  }
  objectives: {
    primary: string
    secondary: string[]
    kpis: string[]
  }
  budget: {
    allocated: number
    spent: number
    currency: string
  }
  timeline: {
    startDate: Date
    endDate: Date
    duration: number // in days
    milestones: CampaignMilestone[]
  }
  channels: {
    digital: string[]
    traditional: string[]
    social: string[]
  }
  content: {
    title: string
    description: string
    images: string[]
    videos: string[]
    documents: string[]
  }
  metrics: CampaignMetrics
  createdBy: string
  assignedAgents: string[]
  createdAt: Date
  updatedAt: Date
  tags: string[]
}

// Campaign Metrics Interface
interface CampaignMetrics {
  reach: {
    total: number
    target: number
    percentage: number
  }
  engagement: {
    clicks: number
    opens: number
    shares: number
    comments: number
  }
  conversions: {
    leads: number
    sales: number
    revenue: number
    conversionRate: number
  }
  roi: {
    investment: number
    return: number
    percentage: number
  }
  performance: {
    ctr: number // Click-through rate
    cpm: number // Cost per mille
    cpc: number // Cost per click
    cpa: number // Cost per acquisition
  }
  lastUpdated: Date
}

// Campaign Milestone Interface
interface CampaignMilestone {
  id: string
  name: string
  description: string
  dueDate: Date
  status: 'pending' | 'in-progress' | 'completed' | 'overdue'
  assignedTo: string
  completedAt?: Date
}

// Monthly Campaign Interface (extends Campaign)
interface MonthlyCampaign extends Campaign {
  month: string
  year: number
  seasonalTheme: string
  specialOffers: CampaignOffer[]
  monthlyGoals: {
    targetLeads: number
    targetSales: number
    targetRevenue: number
  }
}

// Campaign Offer Interface
interface CampaignOffer {
  id: string
  title: string
  description: string
  discount: {
    type: 'percentage' | 'fixed'
    value: number
  }
  validFrom: Date
  validTo: Date
  terms: string[]
  redemptionCode?: string
}

// Campaign Filter Interface
interface CampaignFilters {
  status: string[]
  type: string[]
  priority: string[]
  dateRange: {
    start: Date
    end: Date
  }
  assignedAgent: string[]
  tags: string[]
  search: string
}
```

## 4. API Endpoints

### 4.1 Campaign Management Endpoints

```typescript
// GET /api/campaigns
interface GetCampaignsRequest {
  page?: number
  limit?: number
  filters?: CampaignFilters
  sortBy?: 'name' | 'createdAt' | 'status' | 'priority'
  sortOrder?: 'asc' | 'desc'
}

interface GetCampaignsResponse {
  campaigns: Campaign[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  filters: CampaignFilters
}

// GET /api/campaigns/[id]
interface GetCampaignResponse {
  campaign: Campaign
  relatedCampaigns: Campaign[]
  performance: CampaignMetrics
}

// POST /api/campaigns
interface CreateCampaignRequest {
  name: string
  description: string
  type: string
  targetAudience: Campaign['targetAudience']
  objectives: Campaign['objectives']
  budget: Campaign['budget']
  timeline: Campaign['timeline']
  channels: Campaign['channels']
  content: Campaign['content']
  assignedAgents: string[]
  tags: string[]
}

// PUT /api/campaigns/[id]
interface UpdateCampaignRequest extends Partial<CreateCampaignRequest> {
  status?: string
}

// DELETE /api/campaigns/[id]
interface DeleteCampaignResponse {
  success: boolean
  message: string
}

// GET /api/campaigns/monthly
interface GetMonthlyCampaignsResponse {
  currentMonth: MonthlyCampaign
  upcomingMonths: MonthlyCampaign[]
  previousMonths: MonthlyCampaign[]
}

// GET /api/campaigns/[id]/metrics
interface GetCampaignMetricsResponse {
  metrics: CampaignMetrics
  timeline: {
    date: string
    value: number
  }[]
  comparison: {
    previous: CampaignMetrics
    industry: CampaignMetrics
  }
}
```

## 5. Component Specifications

### 5.1 Campaign Layout Component

```typescript
// /src/app/campaigns/page.tsx
interface CampaignLayoutProps {
  children: React.ReactNode
}

const CampaignLayout: React.FC<CampaignLayoutProps> = ({ children }) => {
  return (
    <div className="campaign-layout">
      <CampaignHeader />
      <CampaignFilters />
      <main className="campaign-content">
        {children}
      </main>
    </div>
  )
}
```

### 5.2 Campaign Header Component

```typescript
// /src/components/campaigns/CampaignHeader.tsx
interface CampaignHeaderProps {
  totalCampaigns: number
  activeCampaigns: number
  monthlyRevenue: number
  onFilterChange: (filters: CampaignFilters) => void
  onCreateCampaign: () => void
}

const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  totalCampaigns,
  activeCampaigns,
  monthlyRevenue,
  onFilterChange,
  onCreateCampaign
}) => {
  return (
    <header className="campaign-header">
      <div className="campaign-stats">
        <StatCard title="Total Campaigns" value={totalCampaigns} />
        <StatCard title="Active Campaigns" value={activeCampaigns} />
        <StatCard title="Monthly Revenue" value={monthlyRevenue} format="currency" />
      </div>
      <div className="campaign-actions">
        <Button onClick={onCreateCampaign} variant="primary">
          Create Campaign
        </Button>
      </div>
    </header>
  )
}
```

### 5.3 Campaign Grid Component

```typescript
// /src/components/campaigns/CampaignGrid.tsx
interface CampaignGridProps {
  campaigns: Campaign[]
  loading: boolean
  onCampaignClick: (campaign: Campaign) => void
  onEditCampaign: (campaign: Campaign) => void
  onDeleteCampaign: (campaignId: string) => void
}

const CampaignGrid: React.FC<CampaignGridProps> = ({
  campaigns,
  loading,
  onCampaignClick,
  onEditCampaign,
  onDeleteCampaign
}) => {
  if (loading) {
    return <CampaignGridSkeleton />
  }

  return (
    <div className="campaign-grid">
      {campaigns.map((campaign) => (
        <CampaignCard
          key={campaign.id}
          campaign={campaign}
          onClick={() => onCampaignClick(campaign)}
          onEdit={() => onEditCampaign(campaign)}
          onDelete={() => onDeleteCampaign(campaign.id)}
        />
      ))}
    </div>
  )
}
```

### 5.4 Campaign Card Component

```typescript
// /src/components/campaigns/CampaignCard.tsx
interface CampaignCardProps {
  campaign: Campaign
  onClick: () => void
  onEdit: () => void
  onDelete: () => void
}

const CampaignCard: React.FC<CampaignCardProps> = ({
  campaign,
  onClick,
  onEdit,
  onDelete
}) => {
  return (
    <div className="campaign-card" onClick={onClick}>
      <div className="campaign-card-header">
        <h3 className="campaign-name">{campaign.name}</h3>
        <div className="campaign-actions">
          <Button size="sm" variant="ghost" onClick={onEdit}>
            <EditIcon />
          </Button>
          <Button size="sm" variant="ghost" onClick={onDelete}>
            <DeleteIcon />
          </Button>
        </div>
      </div>
      
      <div className="campaign-card-content">
        <p className="campaign-description">{campaign.description}</p>
        
        <div className="campaign-metrics">
          <MetricItem label="Reach" value={campaign.metrics.reach.total} />
          <MetricItem label="Engagement" value={campaign.metrics.engagement.clicks} />
          <MetricItem label="Conversions" value={campaign.metrics.conversions.leads} />
        </div>
        
        <div className="campaign-status">
          <StatusBadge status={campaign.status} />
          <PriorityBadge priority={campaign.priority} />
        </div>
        
        <div className="campaign-timeline">
          <span className="campaign-dates">
            {formatDate(campaign.timeline.startDate)} - {formatDate(campaign.timeline.endDate)}
          </span>
          <ProgressBar 
            current={getDaysElapsed(campaign.timeline.startDate, new Date())}
            total={campaign.timeline.duration}
          />
        </div>
      </div>
    </div>
  )
}
```

### 5.5 Monthly Campaign Card Component

```typescript
// /src/components/campaigns/MonthlyCampaignCard.tsx
interface MonthlyCampaignCardProps {
  campaign: MonthlyCampaign
  onClick: () => void
}

const MonthlyCampaignCard: React.FC<MonthlyCampaignCardProps> = ({
  campaign,
  onClick
}) => {
  return (
    <div className="monthly-campaign-card" onClick={onClick}>
      <div className="monthly-campaign-header">
        <h3 className="monthly-campaign-title">{campaign.name}</h3>
        <div className="monthly-campaign-period">
          {campaign.month} {campaign.year}
        </div>
      </div>
      
      <div className="monthly-campaign-content">
        <div className="monthly-theme">
          <span className="theme-label">Theme:</span>
          <span className="theme-value">{campaign.seasonalTheme}</span>
        </div>
        
        <div className="monthly-goals">
          <GoalItem 
            label="Target Leads" 
            current={campaign.metrics.conversions.leads}
            target={campaign.monthlyGoals.targetLeads}
          />
          <GoalItem 
            label="Target Sales" 
            current={campaign.metrics.conversions.sales}
            target={campaign.monthlyGoals.targetSales}
          />
          <GoalItem 
            label="Target Revenue" 
            current={campaign.metrics.conversions.revenue}
            target={campaign.monthlyGoals.targetRevenue}
            format="currency"
          />
        </div>
        
        <div className="monthly-offers">
          <h4>Special Offers</h4>
          {campaign.specialOffers.map((offer) => (
            <OfferItem key={offer.id} offer={offer} />
          ))}
        </div>
      </div>
    </div>
  )
}
```

### 5.6 Campaign Modal Component

```typescript
// /src/components/campaigns/CampaignModal.tsx
interface CampaignModalProps {
  campaign: Campaign | null
  isOpen: boolean
  onClose: () => void
  onEdit: (campaign: Campaign) => void
  onDelete: (campaignId: string) => void
}

const CampaignModal: React.FC<CampaignModalProps> = ({
  campaign,
  isOpen,
  onClose,
  onEdit,
  onDelete
}) => {
  if (!campaign) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="large">
      <div className="campaign-modal">
        <div className="campaign-modal-header">
          <h2 className="campaign-modal-title">{campaign.name}</h2>
          <div className="campaign-modal-actions">
            <Button variant="outline" onClick={() => onEdit(campaign)}>
              Edit Campaign
            </Button>
            <Button variant="destructive" onClick={() => onDelete(campaign.id)}>
              Delete Campaign
            </Button>
            <Button variant="ghost" onClick={onClose}>
              <CloseIcon />
            </Button>
          </div>
        </div>
        
        <div className="campaign-modal-content">
          <CampaignDetails campaign={campaign} />
          <CampaignMetrics metrics={campaign.metrics} />
          <CampaignTimeline campaign={campaign} />
        </div>
      </div>
    </Modal>
  )
}
```

## 6. Styling & UI Specifications

### 6.1 Campaign Grid Layout

```css
.campaign-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
  padding: 1rem;
}

.campaign-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid #e5e7eb;
}

.campaign-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  border-color: #3b82f6;
}

.monthly-campaign-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 16px;
  padding: 2rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.monthly-campaign-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
}
```

### 6.2 Campaign Modal Styling

```css
.campaign-modal {
  max-width: 1200px;
  max-height: 90vh;
  overflow-y: auto;
}

.campaign-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.campaign-modal-content {
  padding: 1.5rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

@media (max-width: 768px) {
  .campaign-modal-content {
    grid-template-columns: 1fr;
  }
}
```

## 7. State Management

### 7.1 Campaign Context

```typescript
// /src/contexts/CampaignContext.tsx
interface CampaignContextType {
  campaigns: Campaign[]
  loading: boolean
  error: string | null
  filters: CampaignFilters
  selectedCampaign: Campaign | null
  modalOpen: boolean
  
  // Actions
  fetchCampaigns: (filters?: CampaignFilters) => Promise<void>
  createCampaign: (campaign: CreateCampaignRequest) => Promise<void>
  updateCampaign: (id: string, updates: UpdateCampaignRequest) => Promise<void>
  deleteCampaign: (id: string) => Promise<void>
  selectCampaign: (campaign: Campaign) => void
  openModal: (campaign: Campaign) => void
  closeModal: () => void
  updateFilters: (filters: CampaignFilters) => void
}

const CampaignContext = createContext<CampaignContextType | null>(null)

export const useCampaigns = () => {
  const context = useContext(CampaignContext)
  if (!context) {
    throw new Error('useCampaigns must be used within CampaignProvider')
  }
  return context
}
```

## 8. API Integration

### 8.1 Campaign Service

```typescript
// /src/lib/data/campaign-service.ts
export class CampaignService {
  private baseUrl = '/api/campaigns'

  async getCampaigns(filters?: CampaignFilters): Promise<GetCampaignsResponse> {
    const response = await fetch(`${this.baseUrl}?${new URLSearchParams(filters as any)}`)
    if (!response.ok) throw new Error('Failed to fetch campaigns')
    return response.json()
  }

  async getCampaign(id: string): Promise<GetCampaignResponse> {
    const response = await fetch(`${this.baseUrl}/${id}`)
    if (!response.ok) throw new Error('Failed to fetch campaign')
    return response.json()
  }

  async createCampaign(campaign: CreateCampaignRequest): Promise<Campaign> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(campaign)
    })
    if (!response.ok) throw new Error('Failed to create campaign')
    return response.json()
  }

  async updateCampaign(id: string, updates: UpdateCampaignRequest): Promise<Campaign> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    })
    if (!response.ok) throw new Error('Failed to update campaign')
    return response.json()
  }

  async deleteCampaign(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'DELETE'
    })
    if (!response.ok) throw new Error('Failed to delete campaign')
  }

  async getMonthlyCampaigns(): Promise<GetMonthlyCampaignsResponse> {
    const response = await fetch(`${this.baseUrl}/monthly`)
    if (!response.ok) throw new Error('Failed to fetch monthly campaigns')
    return response.json()
  }

  async getCampaignMetrics(id: string): Promise<GetCampaignMetricsResponse> {
    const response = await fetch(`${this.baseUrl}/${id}/metrics`)
    if (!response.ok) throw new Error('Failed to fetch campaign metrics')
    return response.json()
  }
}
```

## 9. Testing Specifications

### 9.1 Unit Tests

```typescript
// /tests/campaigns/campaign-card.test.tsx
describe('CampaignCard', () => {
  it('renders campaign information correctly', () => {
    const mockCampaign = createMockCampaign()
    render(<CampaignCard campaign={mockCampaign} onClick={jest.fn()} />)
    
    expect(screen.getByText(mockCampaign.name)).toBeInTheDocument()
    expect(screen.getByText(mockCampaign.description)).toBeInTheDocument()
  })

  it('calls onClick when card is clicked', () => {
    const mockOnClick = jest.fn()
    const mockCampaign = createMockCampaign()
    render(<CampaignCard campaign={mockCampaign} onClick={mockOnClick} />)
    
    fireEvent.click(screen.getByRole('button'))
    expect(mockOnClick).toHaveBeenCalledWith(mockCampaign)
  })
})
```

### 9.2 Integration Tests

```typescript
// /tests/campaigns/campaign-flow.integration.test.ts
describe('Campaign Management Flow', () => {
  it('displays campaigns in grid layout', async () => {
    const mockCampaigns = createMockCampaigns(5)
    mockApiResponse('/api/campaigns', { campaigns: mockCampaigns })
    
    render(<CampaignPage />)
    
    await waitFor(() => {
      expect(screen.getAllByTestId('campaign-card')).toHaveLength(5)
    })
  })

  it('opens modal when campaign card is clicked', async () => {
    const mockCampaign = createMockCampaign()
    mockApiResponse('/api/campaigns', { campaigns: [mockCampaign] })
    
    render(<CampaignPage />)
    
    await waitFor(() => {
      fireEvent.click(screen.getByTestId('campaign-card'))
    })
    
    expect(screen.getByTestId('campaign-modal')).toBeInTheDocument()
  })
})
```

## 10. Performance Considerations

### 10.1 Lazy Loading

```typescript
// Lazy load campaign modal
const CampaignModal = lazy(() => import('./CampaignModal'))

// Lazy load campaign metrics
const CampaignMetrics = lazy(() => import('./CampaignMetrics'))
```

### 10.2 Virtual Scrolling

```typescript
// For large campaign lists
import { FixedSizeList as List } from 'react-window'

const VirtualizedCampaignGrid: React.FC<{ campaigns: Campaign[] }> = ({ campaigns }) => {
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style}>
      <CampaignCard campaign={campaigns[index]} />
    </div>
  )

  return (
    <List
      height={600}
      itemCount={campaigns.length}
      itemSize={200}
    >
      {Row}
    </List>
  )
}
```

## 11. Security Considerations

### 11.1 Input Validation

```typescript
// Campaign input validation
const validateCampaignInput = (input: CreateCampaignRequest): ValidationResult => {
  const errors: string[] = []
  
  if (!input.name || input.name.length < 3) {
    errors.push('Campaign name must be at least 3 characters')
  }
  
  if (!input.description || input.description.length < 10) {
    errors.push('Campaign description must be at least 10 characters')
  }
  
  if (input.budget.allocated <= 0) {
    errors.push('Budget must be greater than 0')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}
```

### 11.2 Permission Checks

```typescript
// Campaign permissions
const canEditCampaign = (campaign: Campaign, user: User): boolean => {
  return user.role === 'admin' || 
         campaign.assignedAgents.includes(user.id) ||
         campaign.createdBy === user.id
}

const canDeleteCampaign = (campaign: Campaign, user: User): boolean => {
  return user.role === 'admin' || campaign.createdBy === user.id
}
```

## 12. Deployment & Configuration

### 12.1 Environment Variables

```bash
# Campaign-specific environment variables
NEXT_PUBLIC_CAMPAIGN_API_URL=/api/campaigns
CAMPAIGN_CACHE_TTL=300
CAMPAIGN_MAX_FILE_SIZE=10485760
CAMPAIGN_ALLOWED_FILE_TYPES=image/jpeg,image/png,application/pdf
```

### 12.2 Feature Flags

```typescript
// Feature flags for campaign features
const CAMPAIGN_FEATURES = {
  MONTHLY_CAMPAIGNS: process.env.NEXT_PUBLIC_FEATURE_MONTHLY_CAMPAIGNS === 'true',
  CAMPAIGN_ANALYTICS: process.env.NEXT_PUBLIC_FEATURE_CAMPAIGN_ANALYTICS === 'true',
  CAMPAIGN_AUTOMATION: process.env.NEXT_PUBLIC_FEATURE_CAMPAIGN_AUTOMATION === 'true'
}
```

This technical specification provides a comprehensive blueprint for implementing the campaign management feature with card-based layouts, monthly campaign support, and detailed modal views. The specification includes all necessary components, data models, API endpoints, styling, and testing considerations.
```

Now let me create the feature branch for this campaign feature:

```bash
# Create and switch to new feature branch
git checkout -b feature/campaign-management

# Add the new technical specification
git add instruct/technical-spec-campaign.md

# Commit the changes
git commit -m "Add technical specification for campaign management feature

- Add comprehensive technical spec for campaign page
- Include card-based layout for campaigns
- Add monthly campaign support
- Include modal for campaign details
- Add data models, API endpoints, and component specifications"
```

The technical specification has been created at `instruct/technical-spec-campaign.md` and includes:

## Key Features Covered:

1. **Campaign Page Layout** - Card-based grid layout for displaying campaigns
2. **Monthly Campaigns** - Special handling for monthly campaigns with seasonal themes
3. **Campaign Modal** - Detailed modal view when clicking on campaign cards
4. **Data Models** - Complete TypeScript interfaces for campaigns, metrics, and offers
5. **API Endpoints** - Full REST API specification for campaign management
6. **Component Architecture** - Detailed component specifications with props and styling
7. **State Management** - Context-based state management for campaigns
8. **Testing** - Unit and integration test specifications
9. **Performance** - Lazy loading and virtual scrolling considerations
10. **Security** - Input validation and permission checks

## Next Steps:

1. **Create the feature branch**: `git checkout -b feature/campaign-management`
2. **Implement the components** based on the technical specification
3. **Create the API endpoints** as specified
4. **Add the styling** according to the CSS specifications
5. **Write tests** following the test specifications

Would you like me to help you implement any specific part of this campaign management feature?
