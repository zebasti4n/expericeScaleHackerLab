'use client'

import DashboardLayout from '@/components/DashboardLayout'
import LineChart from '@/components/charts/LineChart'
import BarChart from '@/components/charts/BarChart'
import DoughnutChart from '@/components/charts/DoughnutChart'
import AreaChart from '@/components/charts/AreaChart'
import {
  trafficTrendsData,
  conversionFunnelData,
  trafficSourcesData,
  channelPerformanceData,
  engagementTrendsData,
  deviceUsageData,
  geographicData,
  revenueGrowthData,
  socialMediaData,
  cacByChannelData
} from '@/components/charts/chartData'
import { 
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  EyeIcon,
  CursorArrowRaysIcon,
  ClockIcon,
  DocumentChartBarIcon,
  CalendarIcon,
  DevicePhoneMobileIcon,
  GlobeAltIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline'

const analyticsOverview = [
  {
    name: 'Total Page Views',
    value: '2.1M',
    change: '+12.3%',
    changeType: 'increase',
    icon: EyeIcon
  },
  {
    name: 'Unique Visitors',
    value: '324K',
    change: '+8.7%',
    changeType: 'increase',
    icon: CursorArrowRaysIcon
  },
  {
    name: 'Avg Session Duration',
    value: '4m 32s',
    change: '+15.2%',
    changeType: 'increase',
    icon: ClockIcon
  },
  {
    name: 'Bounce Rate',
    value: '34.2%',
    change: '-5.1%',
    changeType: 'decrease',
    icon: DocumentChartBarIcon
  }
]

const topPages = [
  { page: '/products', views: '145,230', percentage: 18.2, avgTime: '3m 45s' },
  { page: '/blog/marketing-tips', views: '89,420', percentage: 11.2, avgTime: '5m 12s' },
  { page: '/about', views: '67,890', percentage: 8.5, avgTime: '2m 18s' },
  { page: '/contact', views: '56,340', percentage: 7.1, avgTime: '1m 56s' },
  { page: '/pricing', views: '45,670', percentage: 5.7, avgTime: '4m 02s' }
]

const trafficSources = [
  { source: 'Organic Search', visitors: '125,430', percentage: 38.7, change: '+12%' },
  { source: 'Direct', visitors: '89,230', percentage: 27.5, change: '+5%' },
  { source: 'Social Media', visitors: '45,670', percentage: 14.1, change: '+22%' },
  { source: 'Email', visitors: '32,140', percentage: 9.9, change: '+8%' },
  { source: 'Paid Search', visitors: '18,920', percentage: 5.8, change: '+35%' },
  { source: 'Referral', visitors: '12,610', percentage: 3.9, change: '-2%' }
]

const conversionFunnel = [
  { stage: 'Landing Page Visits', count: '45,230', percentage: 100, dropOff: 0 },
  { stage: 'Product Interest', count: '23,140', percentage: 51.2, dropOff: 48.8 },
  { stage: 'Added to Cart', count: '8,920', percentage: 19.7, dropOff: 31.5 },
  { stage: 'Checkout Started', count: '5,240', percentage: 11.6, dropOff: 8.1 },
  { stage: 'Purchase Completed', count: '3,140', percentage: 6.9, dropOff: 4.7 }
]

const timeBasedMetrics = [
  { period: 'Last 7 Days', sessions: '89,430', users: '67,230', pageviews: '234,560' },
  { period: 'Last 30 Days', sessions: '324,120', users: '245,670', pageviews: '892,340' },
  { period: 'Last 90 Days', sessions: '987,450', users: '723,140', pageviews: '2,456,780' },
  { period: 'Last Year', sessions: '4,234,560', users: '3,145,230', pageviews: '12,345,670' }
]

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Overview</h1>
          <p className="mt-2 text-gray-600">Comprehensive analytics and insights into your marketing performance</p>
        </div>

        {/* Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {analyticsOverview.map((metric) => {
            const Icon = metric.icon
            const TrendIcon = metric.changeType === 'increase' ? ArrowTrendingUpIcon : ArrowTrendingDownIcon
            const trendColor = metric.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
            
            return (
              <div key={metric.name} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Icon className="h-8 w-8 text-gray-400" />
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
                    </dl>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Pages */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Top Performing Pages</h2>
              <p className="text-sm text-gray-500">Most visited pages this month</p>
            </div>
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Page
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Avg Time
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {topPages.map((page, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{page.page}</div>
                        <div className="text-sm text-gray-500">{page.percentage}% of total</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {page.views}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {page.avgTime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Traffic Sources */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Traffic Sources</h2>
              <p className="text-sm text-gray-500">Where your visitors are coming from</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {trafficSources.map((source, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-900">{source.source}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">{source.visitors}</span>
                          <span className={`text-xs font-medium ${
                            source.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {source.change}
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${source.percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{source.percentage}% of total traffic</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Conversion Funnel</h2>
            <p className="text-sm text-gray-500">Track user journey from landing to conversion</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {conversionFunnel.map((stage, index) => (
                <div key={index} className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{stage.stage}</span>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">{stage.count} users</span>
                      <span className="text-sm font-medium text-gray-900">{stage.percentage}%</span>
                      {index > 0 && (
                        <span className="text-xs text-red-600">-{stage.dropOff}% drop-off</span>
                      )}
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
                      style={{ width: `${stage.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Time-based Metrics */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Historical Performance</h2>
            <p className="text-sm text-gray-500">Traffic metrics across different time periods</p>
          </div>
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time Period
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sessions
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Users
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Page Views
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {timeBasedMetrics.map((period, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <CalendarIcon className="h-5 w-5 text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-900">{period.period}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {period.sessions}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {period.users}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {period.pageviews}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Traffic Trends Chart */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Traffic Trends - Last 30 Days</h2>
          <LineChart 
            title=""
            data={trafficTrendsData}
            height={400}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Traffic Sources Distribution */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Traffic Sources Distribution</h2>
            <DoughnutChart
              title=""
              data={trafficSourcesData}
              centerText="324K"
              centerSubtext="Total Visitors"
              height={350}
            />
          </div>

          {/* Channel Performance */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Revenue by Channel</h2>
            <BarChart
              title=""
              data={channelPerformanceData}
              height={350}
            />
          </div>
        </div>

        {/* User Engagement Trends */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">User Engagement Trends</h2>
          <AreaChart
            title=""
            data={engagementTrendsData}
            height={400}
          />
        </div>

        {/* Additional Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Device Usage */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center mb-4">
              <DevicePhoneMobileIcon className="h-6 w-6 text-gray-400 mr-3" />
              <h2 className="text-lg font-medium text-gray-900">Device Usage</h2>
            </div>
            <DoughnutChart
              title=""
              data={deviceUsageData}
              centerText="436K"
              centerSubtext="Total Sessions"
              height={280}
            />
          </div>

          {/* Geographic Distribution */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center mb-4">
              <GlobeAltIcon className="h-6 w-6 text-gray-400 mr-3" />
              <h2 className="text-lg font-medium text-gray-900">Top Countries</h2>
            </div>
            <BarChart
              title=""
              data={geographicData}
              height={280}
              horizontal={true}
            />
          </div>

          {/* Social Media Performance */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center mb-4">
              <ChartBarIcon className="h-6 w-6 text-gray-400 mr-3" />
              <h2 className="text-lg font-medium text-gray-900">Social Engagement</h2>
            </div>
            <BarChart
              title=""
              data={socialMediaData}
              height={280}
            />
          </div>
        </div>

        {/* Revenue Growth and CAC */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Growth */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center mb-4">
              <CurrencyDollarIcon className="h-6 w-6 text-gray-400 mr-3" />
              <h2 className="text-lg font-medium text-gray-900">Revenue Growth Trends</h2>
            </div>
            <AreaChart
              title=""
              data={revenueGrowthData}
              height={350}
            />
          </div>

          {/* Customer Acquisition Cost */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Customer Acquisition Cost by Channel</h2>
            <BarChart
              title=""
              data={cacByChannelData}
              height={350}
            />
          </div>
        </div>

        {/* Conversion Funnel Analysis */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Conversion Funnel Analysis</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <BarChart
                title=""
                data={conversionFunnelData}
                height={300}
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-md font-medium text-gray-800">Funnel Insights</h3>
              <div className="space-y-3">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-blue-900">Landing → Product View</span>
                    <span className="text-sm text-blue-700">45% conversion</span>
                  </div>
                  <div className="text-xs text-blue-600 mt-1">55,000 visitors dropped off</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-purple-900">Product → Add to Cart</span>
                    <span className="text-sm text-purple-700">40% conversion</span>
                  </div>
                  <div className="text-xs text-purple-600 mt-1">27,000 visitors dropped off</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-green-900">Cart → Purchase</span>
                    <span className="text-sm text-green-700">47% conversion</span>
                  </div>
                  <div className="text-xs text-green-600 mt-1">9,500 visitors completed purchase</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
