'use client'

import DashboardLayout from '@/components/DashboardLayout'
import {
  CurrencyDollarIcon,
  UserGroupIcon,
  TrophyIcon,
  ClockIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarDaysIcon,
  FunnelIcon,
  ChartBarIcon,
  BanknotesIcon,
  TagIcon,
  HandRaisedIcon,
  BuildingOfficeIcon,
  CheckCircleIcon,
  XMarkIcon,
  ExclamationTriangleIcon,
  LightBulbIcon,
  ChartPieIcon,
  ClipboardDocumentListIcon
} from '@heroicons/react/24/outline'
import LineChart from '@/components/charts/LineChart'
import BarChart from '@/components/charts/BarChart'
import DoughnutChart from '@/components/charts/DoughnutChart'

// Sales KPI Overview Data
const salesOverview = [
  {
    name: 'Total Pipeline Value',
    value: '$2,847,392',
    change: '+12.5%',
    changeType: 'increase' as const,
    icon: CurrencyDollarIcon,
    description: 'Sum of all open opportunities'
  },
  {
    name: 'Monthly Recurring Revenue',
    value: '$347,892',
    change: '+8.3%',
    changeType: 'increase' as const,
    icon: BanknotesIcon,
    description: 'Predictable monthly revenue'
  },
  {
    name: 'Sales Qualified Leads',
    value: '234',
    change: '+15.2%',
    changeType: 'increase' as const,
    icon: UserGroupIcon,
    description: 'Leads ready for sales outreach'
  },
  {
    name: 'Average Deal Size',
    value: '$24,890',
    change: '-3.1%',
    changeType: 'decrease' as const,
    icon: TagIcon,
    description: 'Average value per closed deal'
  },
  {
    name: 'Sales Cycle Length',
    value: '42 days',
    change: '-5.8%',
    changeType: 'increase' as const,
    icon: ClockIcon,
    description: 'Average time to close deals'
  },
  {
    name: 'Win Rate',
    value: '34.2%',
    change: '+2.4%',
    changeType: 'increase' as const,
    icon: TrophyIcon,
    description: 'Percentage of won opportunities'
  },
  {
    name: 'Customer Acquisition Cost',
    value: '$2,890',
    change: '-8.7%',
    changeType: 'increase' as const,
    icon: ChartBarIcon,
    description: 'Cost to acquire new customer'
  },
  {
    name: 'Customer Lifetime Value',
    value: '$89,450',
    change: '+18.9%',
    changeType: 'increase' as const,
    icon: HandRaisedIcon,
    description: 'Expected revenue per customer'
  }
]

// Sales Pipeline Data
const pipelineStages = [
  { stage: 'Lead Generation', count: 487, value: '$1,247,890', conversion: 45.2 },
  { stage: 'Qualification', count: 220, value: '$892,340', conversion: 62.8 },
  { stage: 'Proposal', count: 138, value: '$645,230', conversion: 48.3 },
  { stage: 'Negotiation', count: 67, value: '$412,890', conversion: 71.4 },
  { stage: 'Closed Won', count: 48, value: '$294,560', conversion: 100 }
]

// Revenue Trends Data
const revenueTrendsData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
  datasets: [
    {
      label: 'Actual Revenue',
      data: [280000, 310000, 290000, 340000, 380000, 365000, 420000, 395000, 450000],
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4
    },
    {
      label: 'Revenue Target',
      data: [300000, 300000, 300000, 350000, 350000, 350000, 400000, 400000, 400000],
      borderColor: 'rgb(239, 68, 68)',
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      borderDash: [5, 5],
      tension: 0.4
    }
  ]
}

// Lead Sources Data
const leadSourcesData = {
  labels: ['Website', 'Cold Outreach', 'Referrals', 'Social Media', 'Events', 'Partners'],
  datasets: [
    {
      data: [35, 25, 20, 12, 5, 3],
      backgroundColor: [
        '#3B82F6',
        '#8B5CF6',
        '#10B981',
        '#F59E0B',
        '#EF4444',
        '#6B7280'
      ],
      borderColor: [
        '#3B82F6',
        '#8B5CF6',
        '#10B981',
        '#F59E0B',
        '#EF4444',
        '#6B7280'
      ],
      borderWidth: 0
    }
  ]
}

// Activity Metrics
const activityMetrics = [
  { activity: 'Calls Made', today: 47, thisWeek: 312, target: 350, completion: 89.1 },
  { activity: 'Emails Sent', today: 89, thisWeek: 523, target: 600, completion: 87.2 },
  { activity: 'Meetings Booked', today: 12, thisWeek: 78, target: 85, completion: 91.8 },
  { activity: 'Demos Delivered', today: 8, thisWeek: 45, target: 50, completion: 90.0 },
  { activity: 'Proposals Sent', today: 5, thisWeek: 23, target: 25, completion: 92.0 }
]

// Recent Deals Data
const recentDeals = [
  {
    company: 'TechCorp Solutions',
    contact: 'James Wilson',
    value: 45000,
    stage: 'Negotiation',
    probability: 75,
    closeDate: '2025-10-15',
    rep: 'Sarah Johnson',
    lastActivity: 'Proposal sent',
    daysInStage: 5
  },
  {
    company: 'Global Dynamics',
    contact: 'Lisa Anderson',
    value: 67000,
    stage: 'Proposal',
    probability: 60,
    closeDate: '2025-10-28',
    rep: 'Michael Chen',
    lastActivity: 'Demo completed',
    daysInStage: 12
  },
  {
    company: 'Innovate Inc.',
    contact: 'Robert Davis',
    value: 23000,
    stage: 'Qualification',
    probability: 40,
    closeDate: '2025-11-10',
    rep: 'Emma Rodriguez',
    lastActivity: 'Discovery call',
    daysInStage: 3
  },
  {
    company: 'Future Systems',
    contact: 'Amanda Foster',
    value: 89000,
    stage: 'Closed Won',
    probability: 100,
    closeDate: '2025-09-20',
    rep: 'Sarah Johnson',
    lastActivity: 'Contract signed',
    daysInStage: 0
  }
]

// Top Accounts Data
const topAccounts = [
  {
    company: 'Enterprise Corp',
    industry: 'Technology',
    revenue: 125000,
    contacts: 8,
    opportunities: 3,
    lastContact: '2 days ago',
    health: 'excellent'
  },
  {
    company: 'MegaSoft Industries',
    industry: 'Software',
    revenue: 98000,
    contacts: 5,
    opportunities: 2,
    lastContact: '1 week ago',
    health: 'good'
  },
  {
    company: 'Global Manufacturing',
    industry: 'Manufacturing',
    revenue: 156000,
    contacts: 12,
    opportunities: 4,
    lastContact: '3 days ago',
    health: 'excellent'
  }
]

// Lost Deals Data with AI Insights
const lostDeals = [
  {
    id: 1,
    company: 'Tech Innovators Ltd',
    contact: 'Mark Stevens',
    value: 85000,
    lostDate: '2025-09-15',
    lostReason: 'Price',
    stage: 'Negotiation',
    daysInPipeline: 45,
    rep: 'Sarah Johnson',
    competitor: 'CompetitorX',
    lastActivity: 'Pricing proposal discussion',
    aiInsight: 'High-value deal lost due to pricing. Consider value-based pricing strategy for similar prospects.',
    category: 'pricing',
    industry: 'Technology',
    dealSize: 'large'
  },
  {
    id: 2,
    company: 'StartupCorp',
    contact: 'Jennifer Lee',
    value: 25000,
    lostDate: '2025-09-18',
    lostReason: 'Budget constraints',
    stage: 'Proposal',
    daysInPipeline: 28,
    rep: 'Michael Chen',
    competitor: 'None',
    lastActivity: 'Budget revision request',
    aiInsight: 'Startup showed strong interest but lacked budget. Potential for future engagement when funding secured.',
    category: 'budget',
    industry: 'Startup',
    dealSize: 'small'
  },
  {
    id: 3,
    company: 'Enterprise Solutions Inc',
    contact: 'David Wilson',
    value: 150000,
    lostDate: '2025-09-20',
    lostReason: 'Feature gap',
    stage: 'Demo',
    daysInPipeline: 62,
    rep: 'Emma Rodriguez',
    competitor: 'MajorPlayer',
    lastActivity: 'Feature comparison discussion',
    aiInsight: 'Lost to competitor with superior reporting features. This is the 3rd deal lost for similar reasons - consider product roadmap update.',
    category: 'product',
    industry: 'Enterprise',
    dealSize: 'large'
  },
  {
    id: 4,
    company: 'Mid-Market Solutions',
    contact: 'Rachel Brown',
    value: 45000,
    lostDate: '2025-09-22',
    lostReason: 'Timing',
    stage: 'Qualification',
    daysInPipeline: 21,
    rep: 'Michael Chen',
    competitor: 'None',
    lastActivity: 'Implementation timeline discussion',
    aiInsight: 'Deal timing didn\'t align with client\'s roadmap. Schedule follow-up for Q1 2026 when they plan to implement.',
    category: 'timing',
    industry: 'Technology',
    dealSize: 'medium'
  }
]

// Lost Deal Insights Data
const lostDealInsights = {
  totalLostValue: 305000,
  totalLostDeals: 4,
  avgDaysInPipeline: 39,
  topLossReasons: [
    { reason: 'Price', count: 1, percentage: 25, value: 85000 },
    { reason: 'Budget constraints', count: 1, percentage: 25, value: 25000 },
    { reason: 'Feature gap', count: 1, percentage: 25, value: 150000 },
    { reason: 'Timing', count: 1, percentage: 25, value: 45000 }
  ],
  competitorAnalysis: [
    { competitor: 'CompetitorX', deals: 1, value: 85000, winRate: '12%' },
    { competitor: 'MajorPlayer', deals: 1, value: 150000, winRate: '8%' },
    { competitor: 'None', deals: 2, value: 70000, winRate: 'N/A' }
  ],
  aiRecommendations: [
    {
      priority: 'high',
      category: 'Product',
      title: 'Enhance Reporting Features',
      description: 'Multiple deals lost due to reporting gaps. Competitive analysis shows this is a key differentiator.',
      impact: 'Could prevent $150K+ future losses',
      action: 'Schedule product roadmap review'
    },
    {
      priority: 'medium',
      category: 'Pricing',
      title: 'Value-Based Pricing Strategy',
      description: 'High-value deals sensitive to price. Consider ROI-focused pricing presentations.',
      impact: 'Could improve large deal closure rate by 15%',
      action: 'Develop value proposition templates'
    },
    {
      priority: 'medium',
      category: 'Process',
      title: 'Budget Qualification Improvement',
      description: 'Better budget qualification could prevent waste of sales cycles on underfunded prospects.',
      impact: 'Reduce wasted time by 20%',
      action: 'Update qualification criteria'
    },
    {
      priority: 'low',
      category: 'Follow-up',
      title: 'Timing-Based Nurture Program',
      description: 'Set up automated follow-up for timing-related losses to re-engage when ready.',
      impact: 'Could recover 30% of timing losses',
      action: 'Create nurture campaigns'
    }
  ]
}

// Lost Deal Trends Data for Chart
const lostDealTrendsData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
  datasets: [
    {
      label: 'Lost Deal Value',
      data: [45000, 67000, 23000, 89000, 34000, 56000, 78000, 45000, 305000],
      borderColor: 'rgb(239, 68, 68)',
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      tension: 0.4
    },
    {
      label: 'Lost Deal Count',
      data: [2, 3, 1, 4, 2, 3, 3, 2, 4],
      borderColor: 'rgb(245, 158, 11)',
      backgroundColor: 'rgba(245, 158, 11, 0.1)',
      tension: 0.4,
      yAxisID: 'y1'
    }
  ]
}

export default function SalesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Sales Dashboard</h1>
            <p className="mt-2 text-gray-600">Track your sales performance, pipeline, and team metrics</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white border border-gray-300 rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Export Report
            </button>
            <button className="bg-blue-600 text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-blue-700">
              Add New Deal
            </button>
          </div>
        </div>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {salesOverview.map((metric) => {
            const Icon = metric.icon
            const TrendIcon = metric.changeType === 'increase' ? ArrowTrendingUpIcon : ArrowTrendingDownIcon
            const trendColor = metric.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
            
            return (
              <div key={metric.name} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {metric.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {metric.value}
                        </div>
                        <div className={`ml-2 flex items-baseline text-sm font-semibold ${trendColor}`}>
                          <TrendIcon className="self-center flex-shrink-0 h-4 w-4" />
                          <span className="ml-1">{metric.change}</span>
                        </div>
                      </dd>
                      <dd className="text-xs text-gray-500 mt-1">{metric.description}</dd>
                    </dl>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Sales Pipeline and Revenue Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Pipeline */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center mb-4">
              <FunnelIcon className="h-6 w-6 text-gray-400 mr-3" />
              <h2 className="text-lg font-medium text-gray-900">Sales Pipeline</h2>
            </div>
            <div className="space-y-4">
              {pipelineStages.map((stage, index) => (
                <div key={stage.stage} className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{stage.stage}</span>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">{stage.count} deals</span>
                      <span className="text-sm font-medium text-gray-900">{stage.value}</span>
                      <span className="text-xs text-gray-500">{stage.conversion}% conv.</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full ${
                        index === 0 ? 'bg-blue-600' :
                        index === 1 ? 'bg-blue-500' :
                        index === 2 ? 'bg-blue-400' :
                        index === 3 ? 'bg-blue-300' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.max(stage.conversion, 10)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Trends */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center mb-4">
              <CurrencyDollarIcon className="h-6 w-6 text-gray-400 mr-3" />
              <h2 className="text-lg font-medium text-gray-900">Revenue Trends</h2>
            </div>
            <LineChart
              title=""
              data={revenueTrendsData}
              height={300}
            />
          </div>
        </div>

        {/* Lead Sources and Activity Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lead Sources */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Lead Sources</h2>
            <DoughnutChart
              title=""
              data={leadSourcesData}
              height={300}
            />
          </div>

          {/* Activity Metrics */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Sales Activities</h2>
            <div className="space-y-4">
              {activityMetrics.map((activity) => (
                <div key={activity.activity}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{activity.activity}</span>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">Today: {activity.today}</span>
                      <span className="text-sm text-gray-600">Week: {activity.thisWeek}</span>
                      <span className="text-sm font-medium text-gray-900">{activity.completion}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        activity.completion >= 90 ? 'bg-green-500' :
                        activity.completion >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${activity.completion}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Deals and Top Accounts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Deals */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Recent Deals</h2>
              <p className="text-sm text-gray-500">Latest opportunities in the pipeline</p>
            </div>
            <div className="divide-y divide-gray-200">
              {recentDeals.map((deal) => (
                <div key={deal.company} className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <BuildingOfficeIcon className="h-5 w-5 text-gray-400 mr-2" />
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{deal.company}</h3>
                        <p className="text-xs text-gray-500">{deal.contact}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-gray-900">
                        ${deal.value.toLocaleString()}
                      </span>
                      <p className="text-xs text-gray-500">{deal.probability}% probability</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        deal.stage === 'Closed Won' ? 'bg-green-100 text-green-800' :
                        deal.stage === 'Negotiation' ? 'bg-blue-100 text-blue-800' :
                        deal.stage === 'Proposal' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {deal.stage}
                      </span>
                      <span className="text-gray-500">{deal.rep}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-500">{deal.closeDate}</p>
                      <p className="text-xs text-gray-400">{deal.lastActivity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Accounts */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Top Accounts</h2>
              <p className="text-sm text-gray-500">Highest value customer accounts</p>
            </div>
            <div className="divide-y divide-gray-200">
              {topAccounts.map((account) => (
                <div key={account.company} className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{account.company}</h3>
                      <p className="text-xs text-gray-500">{account.industry}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-gray-900">
                        ${account.revenue.toLocaleString()}
                      </span>
                      <div className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full mt-1 ${
                        account.health === 'excellent' ? 'bg-green-100 text-green-800' :
                        account.health === 'good' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        <div className={`w-2 h-2 rounded-full mr-1 ${
                          account.health === 'excellent' ? 'bg-green-400' :
                          account.health === 'good' ? 'bg-blue-400' :
                          'bg-yellow-400'
                        }`}></div>
                        {account.health}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div>
                      <span>{account.contacts} contacts</span>
                      <span className="mx-2">•</span>
                      <span>{account.opportunities} opportunities</span>
                    </div>
                    <span>Last contact: {account.lastContact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lost Deals Analysis with AI Insights */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-medium text-gray-900">Lost Deals Analysis</h2>
                <p className="text-sm text-gray-500">AI-powered insights from lost opportunities</p>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
                <span>${lostDealInsights.totalLostValue.toLocaleString()} lost this month</span>
              </div>
            </div>
          </div>

          {/* Lost Deals Overview Metrics */}
          <div className="px-6 py-4 bg-red-50 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">${lostDealInsights.totalLostValue.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Lost Value</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{lostDealInsights.totalLostDeals}</div>
                <div className="text-sm text-gray-600">Deals Lost</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{lostDealInsights.avgDaysInPipeline}</div>
                <div className="text-sm text-gray-600">Avg Days in Pipeline</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">4</div>
                <div className="text-sm text-gray-600">Top Loss Reasons</div>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Lost Deals */}
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-4">Recent Lost Deals</h3>
                <div className="space-y-4">
                  {lostDeals.map((deal) => (
                    <div key={deal.id} className="border border-red-200 rounded-lg p-4 bg-red-50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <BuildingOfficeIcon className="h-4 w-4 text-red-500 mr-2" />
                          <div>
                            <h4 className="text-sm font-medium text-gray-900">{deal.company}</h4>
                            <p className="text-xs text-gray-500">{deal.contact}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-medium text-red-600">
                            -${deal.value.toLocaleString()}
                          </span>
                          <p className="text-xs text-gray-500">{deal.lostDate}</p>
                        </div>
                      </div>
                      <div className="text-xs text-gray-600 mb-2">
                        <span className="font-medium">Reason:</span> {deal.lostReason} | 
                        <span className="ml-1 font-medium">Stage:</span> {deal.stage} | 
                        <span className="ml-1 font-medium">Competitor:</span> {deal.competitor}
                      </div>
                      <div className="bg-white rounded p-2 border-l-4 border-blue-400">
                        <div className="flex items-start">
                          <LightBulbIcon className="h-4 w-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                          <p className="text-xs text-blue-700">{deal.aiInsight}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Loss Reasons Analysis */}
              <div>
                <h3 className="text-md font-medium text-gray-900 mb-4">Loss Reasons Breakdown</h3>
                <div className="space-y-3">
                  {lostDealInsights.topLossReasons.map((reason, index) => (
                    <div key={reason.reason} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                          <span className="text-red-600 text-sm font-bold">{index + 1}</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{reason.reason}</div>
                          <div className="text-xs text-gray-500">{reason.count} deal(s)</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">${reason.value.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{reason.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Competitor Analysis */}
                <h3 className="text-md font-medium text-gray-900 mt-6 mb-4">Competitor Impact</h3>
                <div className="space-y-2">
                  {lostDealInsights.competitorAnalysis.map((comp) => (
                    <div key={comp.competitor} className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                      <div>
                        <span className="text-sm font-medium text-gray-900">{comp.competitor}</span>
                        <span className="text-xs text-gray-500 ml-2">({comp.deals} deals)</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-900">${comp.value.toLocaleString()}</div>
                        <div className="text-xs text-yellow-600">Win rate: {comp.winRate}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center">
              <LightBulbIcon className="h-6 w-6 text-blue-500 mr-3" />
              <div>
                <h2 className="text-lg font-medium text-gray-900">AI-Powered Recommendations</h2>
                <p className="text-sm text-gray-500">Data-driven suggestions to reduce future losses</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {lostDealInsights.aiRecommendations.map((rec, index) => (
                <div key={index} className={`border rounded-lg p-4 ${
                  rec.priority === 'high' ? 'border-red-200 bg-red-50' :
                  rec.priority === 'medium' ? 'border-yellow-200 bg-yellow-50' :
                  'border-blue-200 bg-blue-50'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                        rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {rec.priority.toUpperCase()}
                      </span>
                      <span className="ml-2 text-xs text-gray-500">{rec.category}</span>
                    </div>
                    <ClipboardDocumentListIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">{rec.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                  <div className="text-xs text-gray-500 mb-2">
                    <strong>Expected Impact:</strong> {rec.impact}
                  </div>
                  <div className="text-xs">
                    <strong className="text-gray-700">Next Action:</strong> {rec.action}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lost Deal Trends Chart */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center mb-4">
            <ChartPieIcon className="h-6 w-6 text-gray-400 mr-3" />
            <h2 className="text-lg font-medium text-gray-900">Lost Deal Trends</h2>
          </div>
          <LineChart
            title=""
            data={lostDealTrendsData}
            height={300}
          />
        </div>
      </div>
    </DashboardLayout>
  )
}
