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
  XMarkIcon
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

// Sales Performance by Rep Data
const salesTeamPerformance = [
  {
    name: 'Sarah Johnson',
    title: 'Senior Sales Executive',
    quota: 150000,
    achieved: 178450,
    deals: 12,
    winRate: 42.3,
    avgDealSize: 14871,
    status: 'exceeded'
  },
  {
    name: 'Michael Chen',
    title: 'Sales Representative',
    quota: 120000,
    achieved: 134890,
    deals: 9,
    winRate: 38.7,
    avgDealSize: 14988,
    status: 'exceeded'
  },
  {
    name: 'Emma Rodriguez',
    title: 'Account Executive',
    quota: 100000,
    achieved: 95670,
    deals: 7,
    winRate: 35.2,
    avgDealSize: 13667,
    status: 'on-track'
  },
  {
    name: 'David Thompson',
    title: 'Sales Representative',
    quota: 110000,
    achieved: 89340,
    deals: 6,
    winRate: 28.9,
    avgDealSize: 14890,
    status: 'at-risk'
  }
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

        {/* Sales Team Performance */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Sales Team Performance</h2>
            <p className="text-sm text-gray-500">Individual rep performance against quotas</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sales Rep
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quota vs Achieved
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Deals Won
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Win Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Avg Deal Size
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {salesTeamPerformance.map((rep) => (
                  <tr key={rep.name}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-blue-600 font-medium text-sm">
                              {rep.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{rep.name}</div>
                          <div className="text-sm text-gray-500">{rep.title}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        ${rep.achieved.toLocaleString()} / ${rep.quota.toLocaleString()}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className={`h-2 rounded-full ${
                            rep.achieved >= rep.quota ? 'bg-green-500' : 
                            rep.achieved >= rep.quota * 0.8 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min((rep.achieved / rep.quota) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {rep.deals}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {rep.winRate}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${rep.avgDealSize.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        rep.status === 'exceeded' ? 'bg-green-100 text-green-800' :
                        rep.status === 'on-track' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {rep.status === 'exceeded' ? 'Exceeded' :
                         rep.status === 'on-track' ? 'On Track' : 'At Risk'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
      </div>
    </DashboardLayout>
  )
}
