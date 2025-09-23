'use client'

import DashboardLayout from '@/components/DashboardLayout'
import LLMAnalytics from '@/components/LLMAnalytics'
import ChannelPerformanceTrends from '@/components/ChannelPerformanceTrends'
import { 
  ShareIcon,
  EnvelopeIcon,
  MagnifyingGlassIcon,
  DevicePhoneMobileIcon,
  CurrencyDollarIcon,
  EyeIcon,
  UserGroupIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

const channelOverview = [
  {
    name: 'Social Media',
    traffic: '32.5%',
    conversions: '8.2%',
    revenue: '$42,350',
    icon: ShareIcon,
    color: 'bg-blue-500',
    trend: '+12%'
  },
  {
    name: 'Email Marketing',
    traffic: '28.1%',
    conversions: '12.8%',
    revenue: '$38,920',
    icon: EnvelopeIcon,
    color: 'bg-green-500',
    trend: '+8%'
  },
  {
    name: 'Organic Search',
    traffic: '24.3%',
    conversions: '6.4%',
    revenue: '$29,180',
    icon: MagnifyingGlassIcon,
    color: 'bg-purple-500',
    trend: '+15%'
  },
  {
    name: 'Paid Advertising',
    traffic: '15.1%',
    conversions: '14.2%',
    revenue: '$52,470',
    icon: CurrencyDollarIcon,
    color: 'bg-orange-500',
    trend: '+22%'
  }
]

const socialChannels = [
  {
    platform: 'Facebook',
    followers: '45.2K',
    engagement: '4.8%',
    reach: '125K',
    posts: 24,
    color: 'bg-blue-600'
  },
  {
    platform: 'Instagram',
    followers: '32.1K',
    engagement: '6.2%',
    reach: '89K',
    posts: 18,
    color: 'bg-pink-500'
  },
  {
    platform: 'Twitter',
    followers: '18.9K',
    engagement: '3.4%',
    reach: '67K',
    posts: 42,
    color: 'bg-blue-400'
  },
  {
    platform: 'LinkedIn',
    followers: '12.7K',
    engagement: '5.1%',
    reach: '34K',
    posts: 16,
    color: 'bg-blue-700'
  }
]

const emailCampaigns = [
  {
    campaign: 'Weekly Newsletter',
    sent: '12,450',
    opened: '3,234',
    clicked: '486',
    openRate: '26.0%',
    clickRate: '3.9%'
  },
  {
    campaign: 'Product Launch',
    sent: '8,920',
    opened: '2,856',
    clicked: '712',
    openRate: '32.0%',
    clickRate: '8.0%'
  },
  {
    campaign: 'Seasonal Promotion',
    sent: '15,670',
    opened: '4,234',
    clicked: '892',
    openRate: '27.0%',
    clickRate: '5.7%'
  }
]

const paidAdPerformance = [
  {
    platform: 'Google Ads',
    spend: '$8,420',
    impressions: '245K',
    clicks: '3,240',
    conversions: '124',
    cpc: '$2.60',
    roas: '4.2x'
  },
  {
    platform: 'Facebook Ads',
    spend: '$5,680',
    impressions: '189K',
    clicks: '2,180',
    conversions: '89',
    cpc: '$2.61',
    roas: '3.8x'
  },
  {
    platform: 'LinkedIn Ads',
    spend: '$3,240',
    impressions: '67K',
    clicks: '890',
    conversions: '34',
    cpc: '$3.64',
    roas: '2.9x'
  }
]

export default function ChannelsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Channel Performance</h1>
          <p className="mt-2 text-gray-600">Track performance across all your marketing channels</p>
        </div>

        {/* Channel Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {channelOverview.map((channel) => {
            const Icon = channel.icon
            return (
              <div key={channel.name} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 p-3 rounded-md ${channel.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {channel.name}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-lg font-semibold text-gray-900">
                          {channel.revenue}
                        </div>
                        <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                          {channel.trend}
                        </div>
                      </dd>
                      <dd className="text-sm text-gray-500">
                        {channel.traffic} traffic • {channel.conversions} conv rate
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Social Media Performance */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Social Media Channels</h2>
            <p className="text-sm text-gray-500">Performance metrics across social platforms</p>
          </div>
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Platform
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Followers
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Engagement Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reach
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Posts This Month
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {socialChannels.map((channel) => (
                  <tr key={channel.platform}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`h-3 w-3 rounded-full ${channel.color} mr-3`}></div>
                        <span className="text-sm font-medium text-gray-900">{channel.platform}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {channel.followers}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {channel.engagement}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {channel.reach}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {channel.posts}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Email Marketing Performance */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Email Campaigns</h2>
              <p className="text-sm text-gray-500">Recent email campaign performance</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {emailCampaigns.map((campaign, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-sm font-medium text-gray-900">{campaign.campaign}</h3>
                      <span className="text-xs text-gray-500">{campaign.sent} sent</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Open Rate:</span>
                        <span className="ml-1 font-medium text-gray-900">{campaign.openRate}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Click Rate:</span>
                        <span className="ml-1 font-medium text-gray-900">{campaign.clickRate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Paid Advertising Performance */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Paid Advertising</h2>
              <p className="text-sm text-gray-500">Ad platform performance metrics</p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {paidAdPerformance.map((ad, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-sm font-medium text-gray-900">{ad.platform}</h3>
                      <span className="text-xs font-medium text-green-600">ROAS: {ad.roas}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs text-gray-600">
                      <div>Spend: <span className="font-medium text-gray-900">{ad.spend}</span></div>
                      <div>Clicks: <span className="font-medium text-gray-900">{ad.clicks}</span></div>
                      <div>CPC: <span className="font-medium text-gray-900">{ad.cpc}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* LLM Brand Visibility Analytics */}
        <LLMAnalytics />

        {/* Channel Performance Trends */}
        <ChannelPerformanceTrends />
      </div>
    </DashboardLayout>
  )
}
