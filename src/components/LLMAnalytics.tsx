'use client'

import { useState } from 'react'
import { 
  BeakerIcon,
  EyeIcon,
  ChatBubbleLeftRightIcon,
  StarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

interface LLMMetric {
  model: string
  brand_mentions: number
  sentiment_score: number
  visibility_rank: number
  response_accuracy: number
  last_updated: string
  trend: 'up' | 'down' | 'stable'
  change_percent: number
}

interface LLMInsight {
  type: 'positive' | 'negative' | 'neutral' | 'opportunity'
  title: string
  description: string
  model: string
  priority: 'high' | 'medium' | 'low'
}

export default function LLMAnalytics() {
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d')

  const llmMetrics: LLMMetric[] = [
    {
      model: 'ChatGPT (GPT-4)',
      brand_mentions: 847,
      sentiment_score: 7.8,
      visibility_rank: 3,
      response_accuracy: 92.4,
      last_updated: '2 hours ago',
      trend: 'up',
      change_percent: 12.5
    },
    {
      model: 'Claude (Anthropic)',
      brand_mentions: 623,
      sentiment_score: 8.2,
      visibility_rank: 2,
      response_accuracy: 89.7,
      last_updated: '1 hour ago',
      trend: 'up',
      change_percent: 8.3
    },
    {
      model: 'Gemini (Google)',
      brand_mentions: 592,
      sentiment_score: 7.1,
      visibility_rank: 4,
      response_accuracy: 85.9,
      last_updated: '3 hours ago',
      trend: 'down',
      change_percent: -2.1
    },
    {
      model: 'Copilot (Microsoft)',
      brand_mentions: 445,
      sentiment_score: 7.5,
      visibility_rank: 5,
      response_accuracy: 88.2,
      last_updated: '1 hour ago',
      trend: 'stable',
      change_percent: 1.2
    },
    {
      model: 'Perplexity AI',
      brand_mentions: 298,
      sentiment_score: 8.4,
      visibility_rank: 1,
      response_accuracy: 94.1,
      last_updated: '30 min ago',
      trend: 'up',
      change_percent: 15.7
    }
  ]

  const llmInsights: LLMInsight[] = [
    {
      type: 'positive',
      title: 'Strong Performance in Perplexity AI',
      description: 'Your brand ranks #1 in Perplexity AI responses with 94.1% accuracy and highly positive sentiment.',
      model: 'Perplexity AI',
      priority: 'high'
    },
    {
      type: 'opportunity',
      title: 'Improvement Opportunity in Gemini',
      description: 'Brand visibility has decreased 2.1% in Gemini. Consider optimizing content for Google\'s training data sources.',
      model: 'Gemini',
      priority: 'medium'
    },
    {
      type: 'positive',
      title: 'ChatGPT Mentions Trending Up',
      description: 'Brand mentions in ChatGPT have increased 12.5% this month, indicating growing awareness.',
      model: 'ChatGPT',
      priority: 'medium'
    },
    {
      type: 'negative',
      title: 'Sentiment Alert in Gemini',
      description: 'Sentiment score in Gemini responses is below average. Review recent brand coverage for potential issues.',
      model: 'Gemini',
      priority: 'high'
    }
  ]

  const refreshData = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setIsRefreshing(false)
    }, 2000)
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <ArrowTrendingUpIcon className="w-4 h-4 text-green-500" />
      case 'down': return <ArrowTrendingDownIcon className="w-4 h-4 text-red-500" />
      default: return <div className="w-4 h-4 bg-gray-400 rounded-full" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-600'
      case 'down': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'positive': return <CheckCircleIcon className="w-5 h-5 text-green-500" />
      case 'negative': return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
      case 'opportunity': return <StarIcon className="w-5 h-5 text-blue-500" />
      default: return <ChatBubbleLeftRightIcon className="w-5 h-5 text-gray-500" />
    }
  }

  const getInsightBgColor = (type: string) => {
    switch (type) {
      case 'positive': return 'bg-green-50 border-green-200'
      case 'negative': return 'bg-red-50 border-red-200'
      case 'opportunity': return 'bg-blue-50 border-blue-200'
      default: return 'bg-gray-50 border-gray-200'
    }
  }

  const getPriorityBadge = (priority: string) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800'
    }
    return colors[priority as keyof typeof colors] || colors.low
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
              <BeakerIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">LLM Brand Visibility</h3>
              <p className="text-sm text-gray-500">Monitor your brand presence across AI models</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <select 
              value={selectedTimeframe}
              onChange={(e) => setSelectedTimeframe(e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <button
              onClick={refreshData}
              disabled={isRefreshing}
              className="flex items-center space-x-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 text-sm"
            >
              <ArrowPathIcon className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Mentions</p>
                <p className="text-2xl font-bold text-gray-900">2,805</p>
              </div>
              <EyeIcon className="w-8 h-8 text-blue-500" />
            </div>
            <p className="text-xs text-green-600 mt-1">+8.4% vs last month</p>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border border-green-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Sentiment</p>
                <p className="text-2xl font-bold text-gray-900">7.8</p>
              </div>
              <StarIcon className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-xs text-green-600 mt-1">+0.3 vs last month</p>
          </div>
          
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Accuracy</p>
                <p className="text-2xl font-bold text-gray-900">90.1%</p>
              </div>
              <CheckCircleIcon className="w-8 h-8 text-purple-500" />
            </div>
            <p className="text-xs text-red-600 mt-1">-1.2% vs last month</p>
          </div>
          
          <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border border-orange-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Top Rank</p>
                <p className="text-2xl font-bold text-gray-900">#1</p>
              </div>
              <ArrowTrendingUpIcon className="w-8 h-8 text-orange-500" />
            </div>
            <p className="text-xs text-gray-500 mt-1">Perplexity AI</p>
          </div>
        </div>

        {/* Detailed LLM Metrics */}
        <div className="mb-6">
          <h4 className="text-md font-semibold text-gray-900 mb-4">Model Performance Breakdown</h4>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3">Model</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3">Mentions</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3">Sentiment</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3">Rank</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3">Accuracy</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3">Trend</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider py-3">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {llmMetrics.map((metric, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="py-4">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-3 ${
                          metric.visibility_rank === 1 ? 'bg-green-400' :
                          metric.visibility_rank <= 3 ? 'bg-yellow-400' : 'bg-red-400'
                        }`}></div>
                        <span className="text-sm font-medium text-gray-900">{metric.model}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-gray-900">{metric.brand_mentions.toLocaleString()}</td>
                    <td className="py-4">
                      <div className="flex items-center">
                        <span className="text-sm text-gray-900">{metric.sentiment_score}/10</span>
                        <div className="ml-2 w-16 h-2 bg-gray-200 rounded-full">
                          <div 
                            className="h-2 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 rounded-full"
                            style={{ width: `${metric.sentiment_score * 10}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        metric.visibility_rank === 1 ? 'bg-green-100 text-green-800' :
                        metric.visibility_rank <= 3 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                      }`}>
                        #{metric.visibility_rank}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-900">{metric.response_accuracy}%</td>
                    <td className="py-4">
                      <div className="flex items-center space-x-1">
                        {getTrendIcon(metric.trend)}
                        <span className={`text-sm ${getTrendColor(metric.trend)}`}>
                          {metric.trend === 'stable' ? '0%' : `${metric.change_percent > 0 ? '+' : ''}${metric.change_percent}%`}
                        </span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center text-xs text-gray-500">
                        <ClockIcon className="w-3 h-3 mr-1" />
                        {metric.last_updated}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Insights */}
        <div>
          <h4 className="text-md font-semibold text-gray-900 mb-4">AI-Generated Insights</h4>
          <div className="space-y-3">
            {llmInsights.map((insight, index) => (
              <div key={index} className={`p-4 rounded-lg border ${getInsightBgColor(insight.type)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getInsightIcon(insight.type)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h5 className="text-sm font-medium text-gray-900">{insight.title}</h5>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityBadge(insight.priority)}`}>
                          {insight.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{insight.description}</p>
                      <p className="text-xs text-gray-500 mt-1">Model: {insight.model}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Items */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h5 className="text-sm font-medium text-blue-900 mb-2">Recommended Actions</h5>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Optimize content for Google's knowledge base to improve Gemini rankings</li>
            <li>• Monitor Claude sentiment trends and address any emerging negative patterns</li>
            <li>• Leverage strong Perplexity AI performance in marketing materials</li>
            <li>• Review ChatGPT response accuracy and ensure factual content alignment</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
