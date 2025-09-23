'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { 
  UserGroupIcon, 
  GlobeAltIcon, 
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  ClockIcon,
  HeartIcon
} from '@heroicons/react/24/outline'

const audienceOverview = [
  {
    name: 'Total Audience',
    value: '45,231',
    change: '+12.5%',
    icon: UserGroupIcon,
    color: 'bg-blue-500'
  },
  {
    name: 'Active Users',
    value: '32,145',
    change: '+8.2%',
    icon: HeartIcon,
    color: 'bg-green-500'
  },
  {
    name: 'New Users',
    value: '8,924',
    change: '+15.3%',
    icon: UserGroupIcon,
    color: 'bg-purple-500'
  },
  {
    name: 'Engagement Rate',
    value: '6.8%',
    change: '+2.1%',
    icon: ClockIcon,
    color: 'bg-orange-500'
  }
]

const demographics = [
  { age: '18-24', percentage: 23, count: '10,403' },
  { age: '25-34', percentage: 35, count: '15,831' },
  { age: '35-44', percentage: 28, count: '12,665' },
  { age: '45-54', percentage: 10, count: '4,523' },
  { age: '55+', percentage: 4, count: '1,809' }
]

const topLocations = [
  { country: 'United States', percentage: 42, users: '19,097' },
  { country: 'United Kingdom', percentage: 18, users: '8,142' },
  { country: 'Canada', percentage: 12, users: '5,428' },
  { country: 'Germany', percentage: 8, users: '3,618' },
  { country: 'Australia', percentage: 6, users: '2,714' },
  { country: 'Other', percentage: 14, users: '6,332' }
]

const deviceData = [
  { device: 'Mobile', percentage: 68, icon: DevicePhoneMobileIcon },
  { device: 'Desktop', percentage: 28, icon: ComputerDesktopIcon },
  { device: 'Tablet', percentage: 4, icon: DevicePhoneMobileIcon }
]

const engagementMetrics = [
  { metric: 'Average Session Duration', value: '3m 42s', trend: '+12%' },
  { metric: 'Pages per Session', value: '4.2', trend: '+8%' },
  { metric: 'Bounce Rate', value: '32.1%', trend: '-5%' },
  { metric: 'Return Visitor Rate', value: '68%', trend: '+15%' }
]

export default function AudiencePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Audience Analytics</h1>
          <p className="mt-2 text-gray-600">Understand your audience demographics, behavior, and engagement patterns</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {audienceOverview.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.name} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 p-3 rounded-md ${item.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {item.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {item.value}
                        </div>
                        <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                          {item.change}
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
          {/* Age Demographics */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Age Demographics</h2>
            <div className="space-y-4">
              {demographics.map((demo) => (
                <div key={demo.age} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-900 w-12">{demo.age}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2 w-48">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${demo.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{demo.percentage}%</div>
                    <div className="text-xs text-gray-500">{demo.count}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Device Usage */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Device Usage</h2>
            <div className="space-y-4">
              {deviceData.map((device) => {
                const Icon = device.icon
                return (
                  <div key={device.device} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-900">{device.device}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-32">
                        <div 
                          className="bg-purple-600 h-2 rounded-full" 
                          style={{ width: `${device.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{device.percentage}%</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Top Locations</h2>
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Country
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Users
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Percentage
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Distribution
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topLocations.map((location, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <GlobeAltIcon className="h-5 w-5 text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-900">{location.country}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {location.users}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {location.percentage}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${location.percentage}%` }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Engagement Metrics */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Engagement Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagementMetrics.map((metric) => (
              <div key={metric.metric} className="text-center">
                <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                <div className="text-sm text-gray-500 mb-1">{metric.metric}</div>
                <div className={`text-sm font-medium ${
                  metric.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.trend} from last month
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
