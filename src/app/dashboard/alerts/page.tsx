'use client'

import DashboardLayout from '@/components/DashboardLayout'
import { 
  BellIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline'

const alertStats = [
  {
    name: 'Active Alerts',
    value: '12',
    color: 'bg-red-500',
    icon: BellIcon
  },
  {
    name: 'Critical',
    value: '3',
    color: 'bg-red-600',
    icon: ExclamationTriangleIcon
  },
  {
    name: 'Warning',
    value: '7',
    color: 'bg-yellow-500',
    icon: ExclamationTriangleIcon
  },
  {
    name: 'Info',
    value: '2',
    color: 'bg-blue-500',
    icon: InformationCircleIcon
  }
]

const recentAlerts = [
  {
    id: 1,
    title: 'High bounce rate detected',
    message: 'Bounce rate increased to 45% in the last 24 hours',
    type: 'critical',
    timestamp: '2 minutes ago',
    source: 'Website Analytics',
    isRead: false,
    metric: 'Bounce Rate: 45%'
  },
  {
    id: 2,
    title: 'Campaign budget threshold reached',
    message: 'Google Ads campaign "Summer Sale" has reached 90% of budget',
    type: 'warning',
    timestamp: '15 minutes ago',
    source: 'Google Ads',
    isRead: false,
    metric: 'Budget: $4,500 / $5,000'
  },
  {
    id: 3,
    title: 'Email open rate below target',
    message: 'Weekly newsletter open rate dropped to 18%',
    type: 'warning',
    timestamp: '1 hour ago',
    source: 'Email Marketing',
    isRead: true,
    metric: 'Open Rate: 18%'
  },
  {
    id: 4,
    title: 'New follower milestone reached',
    message: 'Instagram account reached 50,000 followers',
    type: 'info',
    timestamp: '2 hours ago',
    source: 'Social Media',
    isRead: true,
    metric: 'Followers: 50K'
  },
  {
    id: 5,
    title: 'Conversion rate spike detected',
    message: 'Product page conversion rate increased by 25%',
    type: 'success',
    timestamp: '3 hours ago',
    source: 'E-commerce',
    isRead: false,
    metric: 'Conversion: +25%'
  },
  {
    id: 6,
    title: 'Social mention volume high',
    message: 'Brand mentions increased by 300% in the last 4 hours',
    type: 'warning',
    timestamp: '4 hours ago',
    source: 'Brand Monitoring',
    isRead: true,
    metric: 'Mentions: +300%'
  }
]

const alertRules = [
  {
    name: 'Bounce Rate Alert',
    condition: 'Bounce rate > 40%',
    enabled: true,
    frequency: 'Real-time'
  },
  {
    name: 'Conversion Drop',
    condition: 'Conversion rate drops > 20%',
    enabled: true,
    frequency: 'Hourly'
  },
  {
    name: 'Traffic Spike',
    condition: 'Traffic increases > 200%',
    enabled: true,
    frequency: 'Real-time'
  },
  {
    name: 'Budget Threshold',
    condition: 'Ad spend > 90% of budget',
    enabled: true,
    frequency: 'Daily'
  },
  {
    name: 'Negative Sentiment',
    condition: 'Negative mentions > 10 per hour',
    enabled: false,
    frequency: 'Hourly'
  }
]

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'critical':
      return XCircleIcon
    case 'warning':
      return ExclamationTriangleIcon
    case 'info':
      return InformationCircleIcon
    case 'success':
      return CheckCircleIcon
    default:
      return BellIcon
  }
}

const getAlertColor = (type: string) => {
  switch (type) {
    case 'critical':
      return 'text-red-600 bg-red-50 border-red-200'
    case 'warning':
      return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    case 'info':
      return 'text-blue-600 bg-blue-50 border-blue-200'
    case 'success':
      return 'text-green-600 bg-green-50 border-green-200'
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200'
  }
}

export default function AlertsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Alerts & Notifications</h1>
            <p className="mt-2 text-gray-600">Monitor important events and threshold breaches</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
              Mark All Read
            </button>
            <button className="bg-blue-600 px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white hover:bg-blue-700">
              Configure Alerts
            </button>
          </div>
        </div>

        {/* Alert Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {alertStats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.name} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 p-3 rounded-md ${stat.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.name}
                      </dt>
                      <dd className="text-2xl font-semibold text-gray-900">
                        {stat.value}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Recent Alerts */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Recent Alerts</h2>
            <p className="text-sm text-gray-500">Latest alerts and notifications from your marketing channels</p>
          </div>
          <div className="divide-y divide-gray-200">
            {recentAlerts.map((alert) => {
              const AlertIcon = getAlertIcon(alert.type)
              const alertColorClass = getAlertColor(alert.type)
              
              return (
                <div key={alert.id} className={`p-6 hover:bg-gray-50 ${!alert.isRead ? 'bg-blue-50' : ''}`}>
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 p-2 rounded-full border ${alertColorClass}`}>
                      <AlertIcon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className={`text-sm font-medium ${!alert.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                          {alert.title}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500">{alert.timestamp}</span>
                          {!alert.isRead ? (
                            <EyeSlashIcon className="h-4 w-4 text-blue-500" />
                          ) : (
                            <EyeIcon className="h-4 w-4 text-gray-400" />
                          )}
                        </div>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">{alert.message}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <span className="text-xs text-gray-500">Source: {alert.source}</span>
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${alertColorClass}`}>
                            {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-gray-900">{alert.metric}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Alert Rules Configuration */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Alert Rules</h2>
            <p className="text-sm text-gray-500">Configure automated alerts for important metrics</p>
          </div>
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Alert Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Condition
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Frequency
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {alertRules.map((rule, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {rule.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {rule.condition}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {rule.frequency}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        rule.enabled 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {rule.enabled ? 'Enabled' : 'Disabled'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                      <button className={`${rule.enabled ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'}`}>
                        {rule.enabled ? 'Disable' : 'Enable'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alert Summary */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Alert Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <ClockIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">24/7</div>
              <div className="text-sm text-gray-500">Monitoring Active</div>
            </div>
            <div className="text-center">
              <BellIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">156</div>
              <div className="text-sm text-gray-500">Alerts This Month</div>
            </div>
            <div className="text-center">
              <CheckCircleIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">98.5%</div>
              <div className="text-sm text-gray-500">Alert Accuracy</div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
