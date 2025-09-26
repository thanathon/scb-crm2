import { DashboardData, MetricCard, ActivityAlert, LeadAssignment, Campaign, Activity, MonthlyTarget, ChartData } from '../types/dashboard'

export class DashboardService {
  static async getDashboardData(): Promise<DashboardData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    return {
      metrics: this.getMetrics(),
      charts: this.getChartData(),
      alerts: this.getActivityAlerts(),
      recentLeads: this.getRecentLeads(),
      campaigns: this.getCampaigns(),
      recentActivities: this.getRecentActivities(),
      monthlyTarget: this.getMonthlyTarget()
    }
  }

  private static getMetrics() {
    return {
      policiesSold: {
        id: 'policies-sold',
        title: 'Policies Sold',
        value: 47,
        subtitle: 'This month',
        icon: 'trophy',
        iconColor: 'text-green-600',
        iconBgColor: 'bg-green-100',
        trend: {
          value: '+12%',
          direction: 'up' as const,
          color: 'text-green-600'
        },
        period: 'This month'
      } as MetricCard,
      premiumGenerated: {
        id: 'premium-generated',
        title: 'Premium Generated',
        value: '฿2.4M',
        subtitle: 'This month',
        icon: 'dollar-sign',
        iconColor: 'text-blue-600',
        iconBgColor: 'bg-blue-100',
        trend: {
          value: '+8%',
          direction: 'up' as const,
          color: 'text-blue-600'
        },
        period: 'This month'
      } as MetricCard,
      conversionRate: {
        id: 'conversion-rate',
        title: 'Conversion Rate',
        value: '68%',
        subtitle: 'Lead to policy',
        icon: 'percentage',
        iconColor: 'text-purple-600',
        iconBgColor: 'bg-purple-100',
        trend: {
          value: '+5%',
          direction: 'up' as const,
          color: 'text-purple-600'
        },
        period: 'Lead to policy'
      } as MetricCard,
      activeLeads: {
        id: 'active-leads',
        title: 'Active Leads',
        value: 124,
        subtitle: 'In pipeline',
        icon: 'users',
        iconColor: 'text-orange-600',
        iconBgColor: 'bg-orange-100',
        trend: {
          value: '-3%',
          direction: 'down' as const,
          color: 'text-red-500'
        },
        period: 'In pipeline'
      } as MetricCard
    }
  }

  private static getActivityAlerts(): ActivityAlert[] {
    return [
      {
        id: '1',
        type: 'renewal',
        priority: 'high',
        title: 'Policy Renewal Due',
        description: "Sarah Johnson's life insurance policy expires in 3 days",
        metadata: {
          customerName: 'Sarah Johnson',
          policyNumber: 'LI-2024-001',
          premium: '฿45,000',
          daysRemaining: 3
        },
        actions: [
          {
            id: '1',
            label: 'Contact Now',
            type: 'primary',
            action: 'contact',
            bgColor: 'bg-red-600',
            textColor: 'text-white'
          },
          {
            id: '2',
            label: 'Remind Later',
            type: 'secondary',
            action: 'remind',
            bgColor: 'bg-white',
            textColor: 'text-red-600',
            borderColor: 'border-red-200'
          }
        ],
        timestamp: new Date(),
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        iconColor: 'text-red-600',
        iconBgColor: 'bg-red-100'
      },
      {
        id: '2',
        type: 'birthday',
        priority: 'medium',
        title: 'Customer Birthday',
        description: "Michael Chen's birthday today - Great time for cross-selling",
        metadata: {
          customerName: 'Michael Chen',
          lastContact: '15 days ago'
        },
        actions: [
          {
            id: '1',
            label: 'Send Wishes',
            type: 'primary',
            action: 'birthday',
            bgColor: 'bg-blue-600',
            textColor: 'text-white'
          },
          {
            id: '2',
            label: 'View Profile',
            type: 'secondary',
            action: 'profile',
            bgColor: 'bg-white',
            textColor: 'text-blue-600',
            borderColor: 'border-blue-200'
          }
        ],
        timestamp: new Date(),
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        iconColor: 'text-blue-600',
        iconBgColor: 'bg-blue-100'
      },
      {
        id: '3',
        type: 'followup',
        priority: 'medium',
        title: 'Follow-up Scheduled',
        description: 'Call back to Priya Sharma regarding health insurance quote',
        metadata: {
          customerName: 'Priya Sharma'
        },
        actions: [
          {
            id: '1',
            label: 'Start Call',
            type: 'primary',
            action: 'call',
            bgColor: 'bg-green-600',
            textColor: 'text-white'
          },
          {
            id: '2',
            label: 'Reschedule',
            type: 'secondary',
            action: 'reschedule',
            bgColor: 'bg-white',
            textColor: 'text-green-600',
            borderColor: 'border-green-200'
          }
        ],
        timestamp: new Date(),
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        iconColor: 'text-green-600',
        iconBgColor: 'bg-green-100'
      },
      {
        id: '4',
        type: 'documentation',
        priority: 'low',
        title: 'Pending Documentation',
        description: 'Awaiting KYC documents from Rajesh Kumar for motor insurance',
        metadata: {
          customerName: 'Rajesh Kumar',
          premium: '฿25,000'
        },
        actions: [
          {
            id: '1',
            label: 'Send Reminder',
            type: 'primary',
            action: 'reminder',
            bgColor: 'bg-yellow-600',
            textColor: 'text-white'
          },
          {
            id: '2',
            label: 'View Details',
            type: 'secondary',
            action: 'details',
            bgColor: 'bg-white',
            textColor: 'text-yellow-600',
            borderColor: 'border-yellow-200'
          }
        ],
        timestamp: new Date(),
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        iconColor: 'text-yellow-600',
        iconBgColor: 'bg-yellow-100'
      }
    ]
  }

  private static getRecentLeads(): LeadAssignment[] {
    return [
      {
        id: '1',
        customer: {
          name: 'Anita Desai',
          phone: '+91 98765 43210',
          avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg'
        },
        campaign: {
          name: 'Health Insurance',
          type: 'health',
          color: 'text-blue-700',
          bgColor: 'bg-blue-100'
        },
        status: {
          label: 'New',
          value: 'new',
          color: 'text-green-700',
          bgColor: 'bg-green-100'
        },
        priority: {
          label: 'High',
          value: 'high',
          color: 'text-red-700',
          bgColor: 'bg-red-100'
        },
        assignedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        actions: ['phone', 'envelope', 'eye']
      },
      {
        id: '2',
        customer: {
          name: 'Vikram Singh',
          phone: '+91 87654 32109',
          avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg'
        },
        campaign: {
          name: 'Motor Insurance',
          type: 'motor',
          color: 'text-green-700',
          bgColor: 'bg-green-100'
        },
        status: {
          label: 'In Progress',
          value: 'in-progress',
          color: 'text-yellow-700',
          bgColor: 'bg-yellow-100'
        },
        priority: {
          label: 'Medium',
          value: 'medium',
          color: 'text-yellow-700',
          bgColor: 'bg-yellow-100'
        },
        assignedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        actions: ['phone', 'envelope', 'eye']
      },
      {
        id: '3',
        customer: {
          name: 'Meera Patel',
          phone: '+91 76543 21098',
          avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg'
        },
        campaign: {
          name: 'Life Insurance',
          type: 'life',
          color: 'text-purple-700',
          bgColor: 'bg-purple-100'
        },
        status: {
          label: 'Quoted',
          value: 'quoted',
          color: 'text-blue-700',
          bgColor: 'bg-blue-100'
        },
        priority: {
          label: 'Low',
          value: 'low',
          color: 'text-green-700',
          bgColor: 'bg-green-100'
        },
        assignedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        actions: ['phone', 'envelope', 'eye']
      },
      {
        id: '4',
        customer: {
          name: 'Arjun Kapoor',
          phone: '+91 65432 10987',
          avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-4.jpg'
        },
        campaign: {
          name: 'Travel Insurance',
          type: 'travel',
          color: 'text-orange-700',
          bgColor: 'bg-orange-100'
        },
        status: {
          label: 'Nurture',
          value: 'nurture',
          color: 'text-gray-700',
          bgColor: 'bg-gray-100'
        },
        priority: {
          label: 'Medium',
          value: 'medium',
          color: 'text-yellow-700',
          bgColor: 'bg-yellow-100'
        },
        assignedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
        actions: ['phone', 'envelope', 'eye']
      }
    ]
  }

  private static getCampaigns(): Campaign[] {
    return [
      {
        id: '1',
        name: 'Health Insurance Drive',
        description: 'Targeting young professionals aged 25-35 for comprehensive health coverage',
        icon: 'heart-pulse',
        iconColor: 'text-blue-600',
        iconBgColor: 'bg-blue-100',
        status: {
          label: 'Active',
          value: 'active',
          color: 'text-green-700',
          bgColor: 'bg-green-100'
        },
        metrics: {
          totalLeads: 156,
          converted: 23,
          conversionRate: '14.7%'
        },
        gradientFrom: 'from-blue-600',
        gradientTo: 'to-blue-800'
      },
      {
        id: '2',
        name: 'Motor Insurance Renewal',
        description: 'Reaching out to existing customers for motor insurance renewals',
        icon: 'car',
        iconColor: 'text-green-600',
        iconBgColor: 'bg-green-100',
        status: {
          label: 'Active',
          value: 'active',
          color: 'text-green-700',
          bgColor: 'bg-green-100'
        },
        metrics: {
          totalLeads: 89,
          converted: 67,
          conversionRate: '75.3%'
        },
        gradientFrom: 'from-green-600',
        gradientTo: 'to-green-800'
      },
      {
        id: '3',
        name: 'Life Insurance Plus',
        description: 'Premium life insurance products for high-net-worth individuals',
        icon: 'shield-heart',
        iconColor: 'text-purple-600',
        iconBgColor: 'bg-purple-100',
        status: {
          label: 'Paused',
          value: 'paused',
          color: 'text-yellow-700',
          bgColor: 'bg-yellow-100'
        },
        metrics: {
          totalLeads: 34,
          converted: 8,
          conversionRate: '23.5%'
        },
        gradientFrom: 'from-purple-600',
        gradientTo: 'to-purple-800'
      }
    ]
  }

  private static getRecentActivities(): Activity[] {
    return [
      {
        id: '1',
        type: 'policy-sold',
        title: 'Policy Sold',
        description: 'Health insurance policy sold to Anita Desai for ฿45,000 annual premium',
        metadata: {
          policyNumber: 'HI-2024-156',
          amount: '+฿45,000'
        },
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        icon: 'handshake',
        iconColor: 'text-green-600',
        iconBgColor: 'bg-green-100'
      },
      {
        id: '2',
        type: 'call-completed',
        title: 'Follow-up Call Completed',
        description: 'Called Vikram Singh regarding motor insurance quote discussion',
        metadata: {
          duration: '12 minutes'
        },
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        icon: 'phone',
        iconColor: 'text-blue-600',
        iconBgColor: 'bg-blue-100'
      },
      {
        id: '3',
        type: 'quote-generated',
        title: 'Quote Generated',
        description: 'Generated comprehensive health insurance quote for Meera Patel',
        metadata: {
          quoteNumber: 'Q-2024-789',
          amount: '฿38,500/year'
        },
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        icon: 'file-invoice',
        iconColor: 'text-purple-600',
        iconBgColor: 'bg-purple-100'
      },
      {
        id: '4',
        type: 'lead-assigned',
        title: 'New Lead Assigned',
        description: 'New lead from Health Insurance Drive campaign assigned to you',
        metadata: {
          source: 'Website form'
        },
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
        icon: 'user-plus',
        iconColor: 'text-orange-600',
        iconBgColor: 'bg-orange-100'
      }
    ]
  }

  private static getMonthlyTarget(): MonthlyTarget {
    return {
      current: 2400000, // ฿2.4M
      target: 3500000,  // ฿3.5M
      percentage: 68,
      currency: '฿'
    }
  }

  private static getChartData() {
    return {
      salesPerformance: {
        id: 'sales-performance',
        title: 'Sales Performance',
        type: 'line' as const,
        data: [1800000, 2100000, 1950000, 2300000, 2150000, 2400000],
        timeRange: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
      },
      leadPipeline: {
        id: 'lead-pipeline',
        title: 'Lead Pipeline',
        type: 'bar' as const,
        data: [45, 32, 28, 19]
      },
      leadStatusDistribution: {
        id: 'lead-status',
        title: 'Lead Status Distribution',
        type: 'donut' as const,
        data: [
          { name: 'New', value: 45, color: '#10b981' },
          { name: 'In Progress', value: 32, color: '#f59e0b' },
          { name: 'Quoted', value: 28, color: '#3b82f6' },
          { name: 'Nurture', value: 19, color: '#6b7280' }
        ]
      }
    }
  }
}
