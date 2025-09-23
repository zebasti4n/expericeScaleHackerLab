'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { 
  ChatBubbleLeftRightIcon, 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon,
  HeartIcon,
  FaceSmileIcon,
  FaceFrownIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon 
} from '@heroicons/react/24/outline'

const brandMentions = [
  {
    id: 1,
    platform: 'Twitter',
    author: '@tech_reviewer',
    content: 'Just tried the new product from @yourcompany - absolutely amazing! The quality is top-notch 🔥',
    sentiment: 'positive',
    timestamp: '2 hours ago',
    engagement: { likes: 45, retweets: 12, replies: 8 },
    influence: 'high'
  },
  {
    id: 2,
    platform: 'Instagram',
    author: '@lifestyle_blogger',
    content: 'Loving the customer service from @yourcompany! They really care about their customers ❤️',
    sentiment: 'positive',
    timestamp: '4 hours ago',
    engagement: { likes: 234, comments: 23, shares: 15 },
    influence: 'medium'
  },
  {
    id: 3,
    platform: 'Facebook',
    author: 'Sarah Johnson',
    content: 'Had some issues with delivery but the support team resolved it quickly. Good recovery!',
    sentiment: 'neutral',
    timestamp: '6 hours ago',
    engagement: { likes: 12, comments: 3, shares: 1 },
    influence: 'low'
  },
  {
    id: 4,
    platform: 'LinkedIn',
    author: 'Marketing Professional',
    content: 'The pricing could be more competitive compared to alternatives in the market.',
    sentiment: 'negative',
    timestamp: '8 hours ago',
    engagement: { likes: 8, comments: 15, shares: 2 },
    influence: 'medium'
  },
]

const competitorData = [
  { name: 'Competitor A', shareOfVoice: 35, sentiment: 82, mentions: 1240 },
  { name: 'Your Brand', shareOfVoice: 28, sentiment: 78, mentions: 980 },
  { name: 'Competitor B', shareOfVoice: 22, sentiment: 71, mentions: 760 },
  { name: 'Competitor C', shareOfVoice: 15, sentiment: 68, mentions: 520 },
]

const sentimentColors = {
  positive: 'text-green-600 bg-green-100',
  neutral: 'text-yellow-600 bg-yellow-100',
  negative: 'text-red-600 bg-red-100'
}

const influenceColors = {
  high: 'border-l-4 border-red-500',
  medium: 'border-l-4 border-yellow-500',
  low: 'border-l-4 border-green-500'
}

export default function BrandInsightsPage() {
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedSentiment, setSelectedSentiment] = useState('all')

  const filteredMentions = brandMentions.filter(mention => 
    selectedSentiment === 'all' || mention.sentiment === selectedSentiment
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <ChatBubbleLeftRightIcon className="h-7 w-7 mr-2 text-purple-600" />
              Brand Insights
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Monitor your brand mentions, sentiment, and competitive landscape
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 text-sm"
            >
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Mentions</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">2,847</p>
                <div className="flex items-center mt-2">
                  <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+12% vs last period</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-xl">💬</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Sentiment Score</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">78%</p>
                <div className="flex items-center mt-2">
                  <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+3% vs last period</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <HeartIcon className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Share of Voice</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">28%</p>
                <div className="flex items-center mt-2">
                  <ArrowTrendingDownIcon className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-2% vs last period</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 text-xl">📊</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Reach</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">847K</p>
                <div className="flex items-center mt-2">
                  <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+18% vs last period</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <span className="text-yellow-600 text-xl">👁️</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sentiment Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sentiment Distribution</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
              <FaceSmileIcon className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Positive</p>
                <p className="text-2xl font-bold text-green-600">64%</p>
                <p className="text-xs text-gray-500">1,823 mentions</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg">
              <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Neutral</p>
                <p className="text-2xl font-bold text-yellow-600">22%</p>
                <p className="text-xs text-gray-500">627 mentions</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg">
              <FaceFrownIcon className="h-8 w-8 text-red-600" />
              <div>
                <p className="text-sm font-medium text-gray-600">Negative</p>
                <p className="text-2xl font-bold text-red-600">14%</p>
                <p className="text-xs text-gray-500">397 mentions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Competitive Analysis */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Competitive Landscape</h3>
          <div className="space-y-4">
            {competitorData.map((competitor, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-2 h-12 rounded-full ${
                    competitor.name === 'Your Brand' ? 'bg-purple-500' : 'bg-gray-300'
                  }`} />
                  <div>
                    <p className={`font-medium ${
                      competitor.name === 'Your Brand' ? 'text-purple-600' : 'text-gray-900'
                    }`}>
                      {competitor.name}
                    </p>
                    <p className="text-sm text-gray-600">{competitor.mentions} mentions</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Share of Voice</p>
                    <p className="text-lg font-bold text-gray-900">{competitor.shareOfVoice}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Sentiment</p>
                    <p className={`text-lg font-bold ${
                      competitor.sentiment >= 80 ? 'text-green-600' :
                      competitor.sentiment >= 70 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {competitor.sentiment}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Mentions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Recent Mentions</h3>
              <div className="mt-4 sm:mt-0 flex space-x-3">
                <select 
                  value={selectedSentiment}
                  onChange={(e) => setSelectedSentiment(e.target.value)}
                  className="rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 text-sm"
                >
                  <option value="all">All Sentiments</option>
                  <option value="positive">Positive Only</option>
                  <option value="neutral">Neutral Only</option>
                  <option value="negative">Negative Only</option>
                </select>
              </div>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {filteredMentions.map((mention) => (
              <div key={mention.id} className={`p-6 hover:bg-gray-50 ${influenceColors[mention.influence]}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm font-medium text-gray-900">{mention.author}</span>
                      <span className="text-sm text-gray-500">{mention.platform}</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${sentimentColors[mention.sentiment]}`}>
                        {mention.sentiment}
                      </span>
                      <span className="text-sm text-gray-500">{mention.timestamp}</span>
                    </div>
                    <p className="text-gray-700 mb-3">{mention.content}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      {mention.engagement.likes && (
                        <span>❤️ {mention.engagement.likes}</span>
                      )}
                      {mention.engagement.retweets && (
                        <span>🔄 {mention.engagement.retweets}</span>
                      )}
                      {mention.engagement.comments && (
                        <span>💬 {mention.engagement.comments}</span>
                      )}
                      {mention.engagement.replies && (
                        <span>💬 {mention.engagement.replies}</span>
                      )}
                      {mention.engagement.shares && (
                        <span>📤 {mention.engagement.shares}</span>
                      )}
                    </div>
                  </div>
                  <div className="ml-4 flex space-x-2">
                    <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                      Respond
                    </button>
                    <button className="text-gray-400 hover:text-gray-600 text-sm font-medium">
                      ⋯
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
