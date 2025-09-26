/**
 * Mock campaign data for development and testing
 */

import { Campaign, MonthlyCampaign, CampaignMetrics, CampaignMilestone, CampaignOffer } from './campaign-interfaces'

// Mock Campaign Metrics
const createMockMetrics = (): CampaignMetrics => ({
  reach: {
    total: Math.floor(Math.random() * 10000) + 1000,
    target: Math.floor(Math.random() * 15000) + 5000,
    percentage: Math.floor(Math.random() * 100)
  },
  engagement: {
    clicks: Math.floor(Math.random() * 1000) + 100,
    opens: Math.floor(Math.random() * 2000) + 500,
    shares: Math.floor(Math.random() * 100) + 10,
    comments: Math.floor(Math.random() * 200) + 20
  },
  conversions: {
    leads: Math.floor(Math.random() * 100) + 10,
    sales: Math.floor(Math.random() * 50) + 5,
    revenue: Math.floor(Math.random() * 50000) + 10000,
    conversionRate: Math.floor(Math.random() * 20) + 5
  },
  roi: {
    investment: Math.floor(Math.random() * 20000) + 5000,
    return: Math.floor(Math.random() * 40000) + 10000,
    percentage: Math.floor(Math.random() * 200) + 50
  },
  performance: {
    ctr: Math.floor(Math.random() * 10) + 1,
    cpm: Math.floor(Math.random() * 50) + 10,
    cpc: Math.floor(Math.random() * 5) + 1,
    cpa: Math.floor(Math.random() * 100) + 20
  },
  lastUpdated: new Date()
})

// Mock Campaign Milestones
const createMockMilestones = (): CampaignMilestone[] => [
  {
    id: '1',
    name: 'Campaign Launch',
    description: 'Initial campaign launch and setup',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    status: 'completed',
    assignedTo: 'John Doe',
    completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    id: '2',
    name: 'Content Creation',
    description: 'Create all marketing materials',
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    status: 'in-progress',
    assignedTo: 'Jane Smith'
  },
  {
    id: '3',
    name: 'Performance Review',
    description: 'Review campaign performance metrics',
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    status: 'pending',
    assignedTo: 'Mike Johnson'
  }
]

// Mock Campaign Offers
const createMockOffers = (): CampaignOffer[] => [
  {
    id: '1',
    title: '20% Off Life Insurance',
    description: 'Get 20% discount on first year premium',
    discount: {
      type: 'percentage',
      value: 20
    },
    validFrom: new Date(),
    validTo: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    terms: ['New customers only', 'Minimum premium $1000', 'Valid for 12 months'],
    redemptionCode: 'LIFE20'
  },
  {
    id: '2',
    title: 'Free Health Checkup',
    description: 'Complimentary health checkup with any health insurance purchase',
    discount: {
      type: 'fixed',
      value: 0
    },
    validFrom: new Date(),
    validTo: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    terms: ['With health insurance purchase', 'Valid at partner clinics', 'Subject to availability']
  }
]

// Mock Regular Campaigns
export const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Summer Life Insurance Drive',
    description: 'Promote life insurance products during summer season with special offers and family protection focus.',
    type: 'seasonal',
    status: 'active',
    priority: 'high',
    targetAudience: {
      demographics: {
        ageRange: { min: 25, max: 55 },
        gender: ['male', 'female'],
        incomeRange: { min: 30000, max: 100000 },
        location: ['Bangkok', 'Chiang Mai', 'Phuket']
      },
      customerSegments: ['families', 'professionals'],
      existingCustomers: true,
      newProspects: true
    },
    objectives: {
      primary: 'Increase life insurance sales by 30%',
      secondary: ['Build brand awareness', 'Generate leads'],
      kpis: ['Sales volume', 'Lead generation', 'Customer acquisition cost']
    },
    budget: {
      allocated: 50000,
      spent: 25000,
      currency: 'THB'
    },
    timeline: {
      startDate: new Date('2024-06-01'),
      endDate: new Date('2024-08-31'),
      duration: 92,
      milestones: createMockMilestones()
    },
    channels: {
      digital: ['Website', 'Email', 'Social Media'],
      traditional: ['TV', 'Radio', 'Print'],
      social: ['Facebook', 'Instagram', 'Line']
    },
    content: {
      title: 'Protect Your Family This Summer',
      description: 'Comprehensive life insurance coverage for your loved ones',
      images: ['summer-family.jpg', 'insurance-benefits.jpg'],
      videos: ['testimonial-video.mp4'],
      documents: ['brochure.pdf', 'terms.pdf']
    },
    metrics: createMockMetrics(),
    createdBy: 'admin-1',
    assignedAgents: ['agent-1', 'agent-2'],
    createdAt: new Date('2024-05-15'),
    updatedAt: new Date(),
    tags: ['life-insurance', 'summer', 'family']
  },
  {
    id: '2',
    name: 'Health Insurance Awareness',
    description: 'Educational campaign about health insurance benefits and coverage options.',
    type: 'product',
    status: 'active',
    priority: 'medium',
    targetAudience: {
      demographics: {
        ageRange: { min: 18, max: 65 },
        gender: ['male', 'female'],
        incomeRange: { min: 20000, max: 80000 },
        location: ['Bangkok', 'Chiang Mai']
      },
      customerSegments: ['young-adults', 'middle-aged'],
      existingCustomers: false,
      newProspects: true
    },
    objectives: {
      primary: 'Educate market about health insurance',
      secondary: ['Generate qualified leads', 'Build trust'],
      kpis: ['Website traffic', 'Lead quality', 'Engagement rate']
    },
    budget: {
      allocated: 30000,
      spent: 15000,
      currency: 'THB'
    },
    timeline: {
      startDate: new Date('2024-07-01'),
      endDate: new Date('2024-09-30'),
      duration: 92,
      milestones: createMockMilestones()
    },
    channels: {
      digital: ['Website', 'Email', 'YouTube'],
      traditional: ['Print', 'Radio'],
      social: ['Facebook', 'Instagram', 'TikTok']
    },
    content: {
      title: 'Your Health, Your Future',
      description: 'Understanding health insurance for better healthcare access',
      images: ['health-benefits.jpg', 'doctor-consultation.jpg'],
      videos: ['health-education.mp4'],
      documents: ['health-guide.pdf']
    },
    metrics: createMockMetrics(),
    createdBy: 'admin-1',
    assignedAgents: ['agent-3', 'agent-4'],
    createdAt: new Date('2024-06-20'),
    updatedAt: new Date(),
    tags: ['health-insurance', 'education', 'awareness']
  },
  {
    id: '3',
    name: 'Customer Retention Program',
    description: 'Retain existing customers through loyalty programs and personalized offers.',
    type: 'retention',
    status: 'active',
    priority: 'high',
    targetAudience: {
      demographics: {
        ageRange: { min: 30, max: 60 },
        gender: ['male', 'female'],
        incomeRange: { min: 40000, max: 120000 },
        location: ['Bangkok', 'Chiang Mai', 'Phuket', 'Pattaya']
      },
      customerSegments: ['existing-customers', 'premium-customers'],
      existingCustomers: true,
      newProspects: false
    },
    objectives: {
      primary: 'Reduce customer churn by 25%',
      secondary: ['Increase customer lifetime value', 'Improve satisfaction'],
      kpis: ['Retention rate', 'Customer satisfaction', 'Upsell rate']
    },
    budget: {
      allocated: 40000,
      spent: 20000,
      currency: 'THB'
    },
    timeline: {
      startDate: new Date('2024-06-15'),
      endDate: new Date('2024-12-31'),
      duration: 200,
      milestones: createMockMilestones()
    },
    channels: {
      digital: ['Email', 'SMS', 'App'],
      traditional: ['Direct Mail'],
      social: ['Facebook', 'Line']
    },
    content: {
      title: 'Thank You for Your Trust',
      description: 'Exclusive benefits and rewards for our valued customers',
      images: ['loyalty-rewards.jpg', 'customer-appreciation.jpg'],
      videos: ['customer-testimonial.mp4'],
      documents: ['loyalty-program.pdf']
    },
    metrics: createMockMetrics(),
    createdBy: 'admin-1',
    assignedAgents: ['agent-1', 'agent-2', 'agent-3'],
    createdAt: new Date('2024-06-01'),
    updatedAt: new Date(),
    tags: ['retention', 'loyalty', 'existing-customers']
  }
]

// Mock Monthly Campaigns
export const mockMonthlyCampaigns: MonthlyCampaign[] = [
  {
    id: 'monthly-1',
    name: 'August Health Focus',
    description: 'Monthly campaign focused on health insurance products with special August promotions.',
    type: 'monthly',
    status: 'active',
    priority: 'high',
    month: 'August',
    year: 2024,
    seasonalTheme: 'Health & Wellness',
    specialOffers: createMockOffers(),
    monthlyGoals: {
      targetLeads: 500,
      targetSales: 100,
      targetRevenue: 2000000
    },
    targetAudience: {
      demographics: {
        ageRange: { min: 25, max: 50 },
        gender: ['male', 'female'],
        incomeRange: { min: 30000, max: 100000 },
        location: ['Bangkok', 'Chiang Mai']
      },
      customerSegments: ['health-conscious', 'families'],
      existingCustomers: true,
      newProspects: true
    },
    objectives: {
      primary: 'Drive health insurance sales in August',
      secondary: ['Promote wellness', 'Build health awareness'],
      kpis: ['Health insurance sales', 'Wellness engagement', 'Lead conversion']
    },
    budget: {
      allocated: 60000,
      spent: 30000,
      currency: 'THB'
    },
    timeline: {
      startDate: new Date('2024-08-01'),
      endDate: new Date('2024-08-31'),
      duration: 31,
      milestones: createMockMilestones()
    },
    channels: {
      digital: ['Website', 'Email', 'Social Media'],
      traditional: ['Print', 'Radio'],
      social: ['Facebook', 'Instagram', 'Line']
    },
    content: {
      title: 'Healthy August, Healthy Life',
      description: 'Comprehensive health insurance coverage for your family',
      images: ['august-health.jpg', 'family-wellness.jpg'],
      videos: ['health-tips.mp4'],
      documents: ['health-brochure.pdf']
    },
    metrics: createMockMetrics(),
    createdBy: 'admin-1',
    assignedAgents: ['agent-1', 'agent-2', 'agent-3'],
    createdAt: new Date('2024-07-25'),
    updatedAt: new Date(),
    tags: ['monthly', 'health', 'august', 'wellness']
  },
  {
    id: 'monthly-2',
    name: 'September Back-to-School',
    description: 'Monthly campaign targeting families with children returning to school, focusing on education insurance.',
    type: 'monthly',
    status: 'draft',
    priority: 'medium',
    month: 'September',
    year: 2024,
    seasonalTheme: 'Education & Family',
    specialOffers: createMockOffers(),
    monthlyGoals: {
      targetLeads: 300,
      targetSales: 75,
      targetRevenue: 1500000
    },
    targetAudience: {
      demographics: {
        ageRange: { min: 30, max: 45 },
        gender: ['male', 'female'],
        incomeRange: { min: 40000, max: 120000 },
        location: ['Bangkok', 'Chiang Mai', 'Phuket']
      },
      customerSegments: ['families', 'parents'],
      existingCustomers: true,
      newProspects: true
    },
    objectives: {
      primary: 'Promote education insurance for families',
      secondary: ['Support back-to-school season', 'Family protection focus'],
      kpis: ['Education insurance sales', 'Family engagement', 'School partnerships']
    },
    budget: {
      allocated: 45000,
      spent: 0,
      currency: 'THB'
    },
    timeline: {
      startDate: new Date('2024-09-01'),
      endDate: new Date('2024-09-30'),
      duration: 30,
      milestones: createMockMilestones()
    },
    channels: {
      digital: ['Website', 'Email', 'Social Media'],
      traditional: ['Print', 'Radio'],
      social: ['Facebook', 'Instagram', 'Line']
    },
    content: {
      title: 'Secure Your Child\'s Future',
      description: 'Education insurance and family protection for the new school year',
      images: ['back-to-school.jpg', 'education-insurance.jpg'],
      videos: ['education-benefits.mp4'],
      documents: ['education-guide.pdf']
    },
    metrics: createMockMetrics(),
    createdBy: 'admin-1',
    assignedAgents: ['agent-2', 'agent-4'],
    createdAt: new Date('2024-08-20'),
    updatedAt: new Date(),
    tags: ['monthly', 'education', 'september', 'family', 'children']
  }
]

// Mock Campaign Filters
export const mockCampaignFilters = {
  status: ['active', 'inactive', 'draft', 'completed', 'paused'],
  type: ['monthly', 'seasonal', 'product', 'retention', 'acquisition'],
  priority: ['high', 'medium', 'low'],
  assignedAgent: ['agent-1', 'agent-2', 'agent-3', 'agent-4'],
  tags: ['life-insurance', 'health-insurance', 'education', 'retention', 'summer', 'family']
}
