// Dashboard data types and interfaces

export interface MetricCard {
  id: string
  title: string
  value: string | number
  subtitle: string
  icon: string
  iconColor: string
  iconBgColor: string
  trend: {
    value: string
    direction: 'up' | 'down'
    color: string
  }
  period: string
}

export interface ActivityAlert {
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
    lastContact?: string
  }
  actions: AlertAction[]
  timestamp: Date
  bgColor: string
  borderColor: string
  iconColor: string
  iconBgColor: string
}

export interface AlertAction {
  id: string
  label: string
  type: 'primary' | 'secondary'
  action: string
  bgColor: string
  textColor: string
  borderColor?: string
}

export interface LeadAssignment {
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
    bgColor: string
  }
  status: {
    label: string
    value: 'new' | 'in-progress' | 'quoted' | 'nurture'
    color: string
    bgColor: string
  }
  priority: {
    label: string
    value: 'high' | 'medium' | 'low'
    color: string
    bgColor: string
  }
  assignedAt: Date
  actions: string[]
}

export interface Campaign {
  id: string
  name: string
  description: string
  icon: string
  iconColor: string
  iconBgColor: string
  status: {
    label: string
    value: 'active' | 'paused' | 'completed'
    color: string
    bgColor: string
  }
  metrics: {
    totalLeads: number
    converted: number
    conversionRate: string
  }
  gradientFrom: string
  gradientTo: string
}

export interface Activity {
  id: string
  type: 'policy-sold' | 'call-completed' | 'quote-generated' | 'lead-assigned'
  title: string
  description: string
  metadata: {
    policyNumber?: string
    amount?: string
    duration?: string
    quoteNumber?: string
    source?: string
  }
  timestamp: Date
  icon: string
  iconColor: string
  iconBgColor: string
}

export interface MonthlyTarget {
  current: number
  target: number
  percentage: number
  currency: string
}

export interface ChartData {
  id: string
  title: string
  type: 'line' | 'bar' | 'pie' | 'donut'
  data: any[]
  timeRange?: string[]
}

export interface DashboardData {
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
  monthlyTarget: MonthlyTarget
}

export interface DashboardUpdate {
  type: 'metric' | 'alert' | 'lead' | 'activity'
  data: any
  timestamp: Date
}

export interface NavigationItem {
  id: string
  label: string
  icon: string
  href: string
  active?: boolean
  badge?: {
    count: number
    color: string
    bgColor: string
  }
}

export interface UserProfile {
  id: string
  name: string
  email: string
  role: string
  avatar: string
}

export interface NotificationBadge {
  count: number
  visible: boolean
}
