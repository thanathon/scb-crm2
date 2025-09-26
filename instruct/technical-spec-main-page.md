# SCBx Insurance CRM - Main Page (Agent Dashboard) Technical Specification

## 1. Overview

This document provides detailed technical specifications for implementing the main page (Agent Dashboard) of the SCBx Insurance CRM application, based on the UI design mockup and system architecture requirements.

## 2. Page Structure & Layout

### 2.1 Header Component
- **Location**: Sticky header at top of page (`sticky top-0 z-50`)
- **Background**: White with subtle border and shadow
- **Components**:
  - Brand logo with gradient background (purple-600 to purple-800)
  - Application title: "SCBx Insurance CRM" with subtitle "Agent Dashboard"
  - Action buttons: "New Lead", "Import Leads"
  - Global search bar (264px width)
  - Notification bell with badge counter
  - User profile dropdown with avatar

### 2.2 Sidebar Navigation
- **Width**: 256px (w-64)
- **Position**: Sticky sidebar with scroll
- **Navigation Items**:
  - Dashboard (active state with purple background)
  - Leads (with badge counter)
  - Customers
  - Policies
  - Campaigns
  - Reports
  - Settings
- **Monthly Target Widget**: Progress card showing target completion

### 2.3 Main Content Area
- **Layout**: Flex-1 with 6-column grid system
- **Sections**: Performance metrics, charts, activity alerts, lead assignments, campaigns, recent activities, quick actions

## 3. Component Specifications

### 3.1 Performance Metrics Cards
```typescript
interface MetricCard {
  id: string
  title: string
  value: string | number
  subtitle: string
  icon: string
  iconColor: string
  trend: {
    value: string
    direction: 'up' | 'down'
    color: string
  }
  period: string
}
```

**Cards Required**:
1. Policies Sold (47, +12%, green trend)
2. Premium Generated (₹2.4M, +8%, blue trend)
3. Conversion Rate (68%, +5%, purple trend)
4. Active Leads (124, -3%, red trend)

### 3.2 Charts Section
```typescript
interface ChartConfig {
  id: string
  title: string
  type: 'line' | 'bar' | 'pie' | 'donut'
  data: any[]
  options: ChartOptions
  timeRange: string[]
}
```

**Charts Required**:
1. **Sales Performance Chart**: Line/bar chart showing 6-month sales data
2. **Lead Pipeline Chart**: Funnel or bar chart showing lead progression
3. **Lead Status Distribution**: Donut chart with status breakdown

### 3.3 Activity Alerts Component
```typescript
interface ActivityAlert {
  id: string
  type: 'renewal' | 'birthday' | 'followup' | 'documentation'
  priority: 'high' | 'medium' | 'low'
  title: string
  description: string
  metadata: {
    customerName: string
    policyNumber?: string
    premium?: string
    daysRemaining?: number
  }
  actions: AlertAction[]
  timestamp: Date
}

interface AlertAction {
  id: string
  label: string
  type: 'primary' | 'secondary'
  action: string
}
```

### 3.4 Lead Assignment Table
```typescript
interface LeadAssignment {
  id: string
  customer: {
    name: string
    phone: string
    avatar: string
  }
  campaign: {
    name: string
    type: string
    color: string
  }
  status: 'new' | 'in-progress' | 'quoted' | 'nurture'
  priority: 'high' | 'medium' | 'low'
  assignedAt: Date
  actions: string[]
}
```

## 4. Data Layer & API Integration

### 4.1 Dashboard API Endpoint
```typescript
// GET /api/dashboard
interface DashboardData {
  metrics: {
    policiesSold: MetricCard
    premiumGenerated: MetricCard
    conversionRate: MetricCard
    activeLeads: MetricCard
  }
  charts: {
    salesPerformance: ChartData
    leadPipeline: ChartData
    leadStatusDistribution: ChartData
  }
  alerts: ActivityAlert[]
  recentLeads: LeadAssignment[]
  campaigns: Campaign[]
  recentActivities: Activity[]
  monthlyTarget: {
    current: number
    target: number
    percentage: number
  }
}
```

### 4.2 Real-time Updates
```typescript
// WebSocket or polling for real-time updates
interface DashboardUpdate {
  type: 'metric' | 'alert' | 'lead' | 'activity'
  data: any
  timestamp: Date
}
```

## 5. State Management

### 5.1 Dashboard Context
```typescript
interface DashboardContextType {
  data: DashboardData | null
  loading: boolean
  error: string | null
  refreshData: () => Promise<void>
  updateMetric: (metricId: string, value: any) => void
  addAlert: (alert: ActivityAlert) => void
  markAlertRead: (alertId: string) => void
}
```

### 5.2 Local State Management
- Use React Query for server state management
- Local state for UI interactions (filters, modal visibility)
- Context for dashboard-wide state sharing

## 6. Responsive Design Specifications

### 6.1 Breakpoints
- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1024px (2-column grid)
- **Desktop**: > 1024px (full 4-column grid)

### 6.2 Mobile Adaptations
- Collapsible sidebar with hamburger menu
- Stacked metric cards
- Horizontal scroll for tables
- Simplified chart views

## 7. Performance Requirements

### 7.1 Loading Performance
- Initial page load: < 2 seconds
- Chart rendering: < 500ms
- API response time: < 300ms
- Image optimization for avatars

### 7.2 Caching Strategy
- Dashboard data: 5-minute cache
- Static assets: Browser cache
- Chart data: Memory cache with invalidation

## 8. Security Considerations

### 8.1 Data Access Control
- Role-based access to metrics
- Agent-specific data filtering
- Secure API endpoints with JWT validation

### 8.2 Client-Side Security
- XSS protection for dynamic content
- CSRF tokens for state-changing operations
- Input sanitization for search queries

## 9. Accessibility Requirements

### 9.1 WCAG 2.1 AA Compliance
- Keyboard navigation support
- Screen reader compatibility
- Color contrast ratios > 4.5:1
- Focus indicators for interactive elements

### 9.2 Semantic HTML
- Proper heading hierarchy
- ARIA labels for complex widgets
- Role attributes for custom components

## 10. Testing Strategy

### 10.1 Unit Tests
- Component rendering tests
- Data transformation logic
- API integration tests
- Utility function tests

### 10.2 Integration Tests
- Dashboard data flow
- User interaction scenarios
- API endpoint integration
- Error handling flows

## 11. Implementation Priority

### Phase 1 (Core Dashboard)
1. Header and sidebar layout
2. Performance metrics cards
3. Basic chart placeholders
4. Activity alerts section

### Phase 2 (Enhanced Features)
1. Interactive charts with Highcharts
2. Lead assignment table
3. Campaign cards
4. Recent activities timeline

### Phase 3 (Advanced Features)
1. Real-time updates
2. Advanced filtering
3. Export functionality
4. Mobile optimizations

## 12. File Structure

```
src/app/dashboard/
├── page.tsx                 # Main dashboard page
├── components/
│   ├── Header.tsx          # Dashboard header
│   ├── Sidebar.tsx         # Navigation sidebar
│   ├── MetricsGrid.tsx     # Performance metrics
│   ├── ChartsSection.tsx   # Charts container
│   ├── ActivityAlerts.tsx  # Alert notifications
│   ├── LeadTable.tsx       # Lead assignments
│   ├── CampaignCards.tsx   # Campaign overview
│   └── QuickActions.tsx    # Action buttons
├── hooks/
│   ├── useDashboardData.ts # Data fetching hook
│   └── useRealTimeUpdates.ts # WebSocket hook
└── types/
    └── dashboard.ts        # TypeScript interfaces
```

This specification provides the foundation for implementing a comprehensive, responsive, and secure agent dashboard that aligns with the UI design and system architecture requirements.

## 13. Design Token Integration

### 13.1 Color Palette (from existing globals.css)
```css
/* Purple theme matching UI design */
--purple-50: #faf7ff
--purple-100: #f3edff
--purple-200: #e9dcff
--purple-300: #d6bfff
--purple-400: #bc95ff
--purple-500: #a06cff
--purple-600: #8b45ff
--purple-700: #7c2eff
--purple-800: #6b1fff
--purple-900: #5a15e8
```

### 13.2 Component Styling Standards
- **Cards**: `bg-white rounded-2xl p-6 shadow-sm border border-gray-100`
- **Buttons**: `rounded-2xl` with appropriate padding and hover states
- **Icons**: FontAwesome with consistent sizing (text-lg, text-xl)
- **Gradients**: Use existing gradient utilities for backgrounds

## 14. Chart Implementation Details

### 14.1 Highcharts Configuration
```typescript
// Sales Performance Chart
const salesChartConfig: Highcharts.Options = {
  chart: { type: 'line', height: 256 },
  title: { text: null },
  xAxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] },
  yAxis: { title: { text: 'Premium (₹)' } },
  series: [{
    name: 'Premium Generated',
    data: [1800000, 2100000, 1950000, 2300000, 2150000, 2400000],
    color: '#8b45ff'
  }],
  legend: { enabled: false },
  credits: { enabled: false }
}

// Lead Status Distribution (Donut Chart)
const leadStatusConfig: Highcharts.Options = {
  chart: { type: 'pie', height: 256 },
  title: { text: null },
  plotOptions: {
    pie: {
      innerSize: '60%',
      dataLabels: { enabled: false }
    }
  },
  series: [{
    data: [
      { name: 'New', y: 45, color: '#10b981' },
      { name: 'In Progress', y: 32, color: '#f59e0b' },
      { name: 'Quoted', y: 28, color: '#3b82f6' },
      { name: 'Nurture', y: 19, color: '#6b7280' }
    ]
  }]
}
```

### 14.2 Chart Responsiveness
- Mobile: Reduce height to 200px, simplify data points
- Tablet: Standard 256px height
- Desktop: Full 256px with all features

## 15. API Service Layer

### 15.1 Dashboard Service
```typescript
// src/lib/services/dashboard-service.ts
export class DashboardService {
  async getDashboardData(userId: string): Promise<DashboardData> {
    // Aggregate data from multiple sources
    const [metrics, alerts, leads, campaigns] = await Promise.all([
      this.getMetrics(userId),
      this.getActivityAlerts(userId),
      this.getRecentLeads(userId),
      this.getActiveCampaigns(userId)
    ])

    return {
      metrics,
      charts: await this.getChartData(userId),
      alerts,
      recentLeads: leads,
      campaigns,
      recentActivities: await this.getRecentActivities(userId),
      monthlyTarget: await this.getMonthlyTarget(userId)
    }
  }

  private async getMetrics(userId: string): Promise<MetricsData> {
    // Calculate metrics from policies, leads, and activities
  }

  private async getActivityAlerts(userId: string): Promise<ActivityAlert[]> {
    // Generate alerts based on policy renewals, birthdays, follow-ups
  }
}
```

### 15.2 Real-time Updates Service
```typescript
// src/lib/services/realtime-service.ts
export class RealtimeService {
  private ws: WebSocket | null = null

  connect(userId: string, onUpdate: (update: DashboardUpdate) => void) {
    // WebSocket connection for real-time updates
  }

  disconnect() {
    // Clean up WebSocket connection
  }
}
```

## 16. Error Handling & Loading States

### 16.1 Error Boundaries
```typescript
// Dashboard-specific error boundary
export class DashboardErrorBoundary extends Component {
  // Handle chart rendering errors, API failures
}
```

### 16.2 Loading States
- **Skeleton loaders** for metric cards during initial load
- **Shimmer effects** for chart containers
- **Progressive loading** for non-critical sections
- **Error states** with retry functionality

## 17. Internationalization Preparation

### 17.1 Text Externalization
```typescript
// src/lib/i18n/dashboard.ts
export const dashboardTexts = {
  en: {
    title: 'Agent Dashboard',
    metrics: {
      policiesSold: 'Policies Sold',
      premiumGenerated: 'Premium Generated',
      conversionRate: 'Conversion Rate',
      activeLeads: 'Active Leads'
    },
    alerts: {
      policyRenewal: 'Policy Renewal Due',
      customerBirthday: 'Customer Birthday',
      followupScheduled: 'Follow-up Scheduled'
    }
  }
}
```

### 17.2 Currency & Number Formatting
```typescript
// Utility for Indian Rupee formatting
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0
  }).format(amount)
}
```

## 18. Performance Optimization

### 18.1 Code Splitting
```typescript
// Lazy load heavy components
const ChartsSection = lazy(() => import('./components/ChartsSection'))
const LeadTable = lazy(() => import('./components/LeadTable'))
```

### 18.2 Memoization Strategy
```typescript
// Memoize expensive calculations
const memoizedMetrics = useMemo(() =>
  calculateMetrics(rawData), [rawData]
)

// Memoize chart configurations
const chartConfig = useMemo(() =>
  generateChartConfig(chartData), [chartData]
)
```

## 19. Browser Compatibility

### 19.1 Supported Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 19.2 Polyfills Required
- IntersectionObserver for lazy loading
- ResizeObserver for responsive charts
- WebSocket fallback for older browsers

## 20. Deployment Considerations

### 20.1 Environment Variables
```env
NEXT_PUBLIC_API_BASE_URL=https://api.scbx-crm.com
NEXT_PUBLIC_WS_URL=wss://ws.scbx-crm.com
NEXT_PUBLIC_CHARTS_LICENSE_KEY=highcharts_license_key
```

### 20.2 Build Optimization
- Bundle analysis for chart libraries
- Image optimization for avatars and icons
- CSS purging for unused Tailwind classes
- Service worker for offline capability (future)
