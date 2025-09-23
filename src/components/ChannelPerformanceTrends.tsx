'use client'

import { useState } from 'react'
import LineChart from '@/components/charts/LineChart'
import BarChart from '@/components/charts/BarChart'
import AreaChart from '@/components/charts/AreaChart'
import { 
  CalendarIcon,
  ArrowPathIcon,
  EyeIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

export default function ChannelPerformanceTrends() {
  const [selectedMetric, setSelectedMetric] = useState('revenue')
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d')
  const [selectedChannels, setSelectedChannels] = useState(['all'])

  // Channel performance data over time
  const channelRevenueData = {
    labels: [
      'Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'
    ],
    datasets: [
      {
        label: 'Social Media',
        data: [8500, 9200, 10100, 8800, 11500, 12200, 10800, 13400],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Email Marketing',
        data: [6800, 7200, 7800, 8100, 8600, 9200, 9800, 10400],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Organic Search',
        data: [5200, 5800, 6400, 7100, 7800, 8200, 8900, 9600],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Paid Advertising',
        data: [12200, 13800, 11900, 14500, 15800, 13200, 16900, 18200],
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: false,
        tension: 0.4
      }
    ]
  }

  const channelTrafficData = {
    labels: [
      'Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'
    ],
    datasets: [
      {
        label: 'Social Media',
        data: [15600, 17200, 18800, 16400, 21200, 23400, 20800, 25600],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Email Marketing',
        data: [12400, 13800, 14600, 15200, 16800, 17400, 18200, 19600],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Organic Search',
        data: [18200, 19800, 21600, 23400, 25200, 26800, 28400, 30200],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Paid Advertising',
        data: [8900, 10200, 9600, 11800, 13200, 11400, 14600, 16200],
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: false,
        tension: 0.4
      }
    ]
  }

  const channelConversionsData = {
    labels: [
      'Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'
    ],
    datasets: [
      {
        label: 'Social Media',
        data: [245, 268, 289, 256, 334, 367, 321, 398],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Email Marketing',
        data: [428, 456, 489, 512, 548, 576, 598, 634],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Organic Search',
        data: [189, 212, 234, 267, 289, 312, 345, 378],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: false,
        tension: 0.4
      },
      {
        label: 'Paid Advertising',
        data: [567, 634, 589, 698, 756, 689, 812, 889],
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: false,
        tension: 0.4
      }
    ]
  }

  // Channel contribution data (stacked area)
  const channelContributionData = {
    labels: [
      'Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'
    ],
    datasets: [
      {
        label: 'Paid Advertising',
        data: [37.2, 39.1, 35.8, 40.2, 42.1, 38.6, 43.8, 45.2],
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.8)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Social Media',
        data: [25.9, 26.1, 30.4, 24.4, 30.7, 35.7, 28.0, 33.3],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Email Marketing',
        data: [20.7, 20.4, 23.5, 22.5, 23.0, 26.9, 25.4, 25.9],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Organic Search',
        data: [15.9, 16.4, 19.3, 19.7, 20.8, 24.0, 23.1, 23.9],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.8)',
        fill: true,
        tension: 0.4
      }
    ]
  }

  const getCurrentData = () => {
    switch (selectedMetric) {
      case 'revenue': return channelRevenueData
      case 'traffic': return channelTrafficData
      case 'conversions': return channelConversionsData
      case 'contribution': return channelContributionData
      default: return channelRevenueData
    }
  }

  const getMetricUnit = () => {
    switch (selectedMetric) {
      case 'revenue': return '$'
      case 'traffic': return ' visits'
      case 'conversions': return ' conversions'
      case 'contribution': return '%'
      default: return ''
    }
  }

  // Performance insights based on data
  const getPerformanceInsights = () => {
    const insights = []
    
    if (selectedMetric === 'revenue') {
      insights.push({
        type: 'positive',
        message: 'Paid Advertising shows strongest growth with 49% increase over 8 weeks',
        icon: '📈'
      })
      insights.push({
        type: 'warning',
        message: 'Social Media revenue volatility detected - consider campaign optimization',
        icon: '⚠️'
      })
    }
    
    if (selectedMetric === 'traffic') {
      insights.push({
        type: 'positive',
        message: 'Organic Search maintains consistent 66% growth trajectory',
        icon: '🔍'
      })
      insights.push({
        type: 'info',
        message: 'Social Media traffic peaks suggest optimal posting schedule effectiveness',
        icon: '📊'
      })
    }
    
    if (selectedMetric === 'conversions') {
      insights.push({
        type: 'positive',
        message: 'Email Marketing leads in conversion consistency with 48% total growth',
        icon: '✉️'
      })
      insights.push({
        type: 'opportunity',
        message: 'Organic Search shows potential for conversion rate optimization',
        icon: '💡'
      })
    }

    return insights
  }

  const insights = getPerformanceInsights()

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-900">Channel Performance Trends</h2>
            <p className="text-sm text-gray-500">Track performance metrics across marketing channels over time</p>
          </div>
          
          <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            {/* Metric Selector */}
            <select 
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="revenue">Revenue</option>
              <option value="traffic">Traffic</option>
              <option value="conversions">Conversions</option>
              <option value="contribution">Contribution %</option>
            </select>
            
            {/* Timeframe Selector */}
            <select 
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Key Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="flex items-center">
              <CurrencyDollarIcon className="w-8 h-8 text-blue-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-lg font-bold text-gray-900">$87.4K</p>
                <p className="text-xs text-green-600">+18.2% vs last period</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg border border-green-100">
            <div className="flex items-center">
              <EyeIcon className="w-8 h-8 text-green-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Total Traffic</p>
                <p className="text-lg font-bold text-gray-900">168.2K</p>
                <p className="text-xs text-green-600">+24.7% vs last period</p>
              </div>
            </div>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
            <div className="flex items-center">
              <UserGroupIcon className="w-8 h-8 text-purple-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Conversions</p>
                <p className="text-lg font-bold text-gray-900">4,023</p>
                <p className="text-xs text-green-600">+31.4% vs last period</p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
            <div className="flex items-center">
              <ChartBarIcon className="w-8 h-8 text-orange-500" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Avg ROI</p>
                <p className="text-lg font-bold text-gray-900">387%</p>
                <p className="text-xs text-green-600">+12.8% vs last period</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Chart */}
        <div className="mb-6">
          {selectedMetric === 'contribution' ? (
            <AreaChart
              title=""
              data={getCurrentData()}
              height={400}
              stacked={true}
            />
          ) : (
            <LineChart
              title=""
              data={getCurrentData()}
              height={400}
            />
          )}
        </div>

        {/* Performance Insights */}
        {insights.length > 0 && (
          <div className="mb-6">
            <h4 className="text-md font-semibold text-gray-900 mb-3">Performance Insights</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {insights.map((insight, index) => (
                <div 
                  key={index} 
                  className={`p-3 rounded-lg border ${
                    insight.type === 'positive' ? 'bg-green-50 border-green-200' :
                    insight.type === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                    insight.type === 'opportunity' ? 'bg-blue-50 border-blue-200' :
                    'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    <span className="text-lg">{insight.icon}</span>
                    <p className="text-sm text-gray-700">{insight.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Channel Legend & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-3">Channel Performance Summary</h4>
            <div className="space-y-2">
              {getCurrentData().datasets.map((dataset, index) => (
                <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: dataset.borderColor }}
                    ></div>
                    <span className="text-sm font-medium text-gray-900">{dataset.label}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-gray-900">
                      {getMetricUnit()}{dataset.data[dataset.data.length - 1].toLocaleString()}
                    </span>
                    <div className="text-xs text-gray-500">
                      Latest week
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-3">Optimization Recommendations</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-start space-x-2">
                <span className="text-blue-500">•</span>
                <span>Increase paid advertising budget during peak performance weeks</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-500">•</span>
                <span>Optimize social media posting schedule based on traffic patterns</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-purple-500">•</span>
                <span>Enhance organic search content to match paid advertising performance</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-orange-500">•</span>
                <span>Scale successful email campaign formats across other channels</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
