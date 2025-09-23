'use client'

import React, { useState, useMemo } from 'react'
import { 
  CampaignBudget, 
  BudgetSummary, 
  BudgetHeatmapData, 
  BUDGET_CATEGORIES,
  BUDGET_STATUSES,
  BudgetCategory 
} from '@/types/budget'
import { 
  CurrencyDollarIcon,
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CalendarDaysIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

// Mock budget data
const mockCampaignBudgets: CampaignBudget[] = [
  {
    id: 'budget-001',
    name: 'Q1 Product Launch - Social',
    category: 'paid-social',
    monthlyBudget: 25000,
    currentSpend: 18750,
    previousMonthSpend: 22300,
    projectedSpend: 24500,
    startDate: new Date('2025-09-01'),
    endDate: new Date('2025-11-30'),
    status: 'on-track',
    lastUpdated: new Date('2025-09-23')
  },
  {
    id: 'budget-002',
    name: 'Google Ads - Search Campaign',
    category: 'paid-search',
    monthlyBudget: 15000,
    currentSpend: 16200,
    previousMonthSpend: 14800,
    projectedSpend: 17500,
    startDate: new Date('2025-09-01'),
    endDate: new Date('2025-12-31'),
    status: 'over-budget',
    lastUpdated: new Date('2025-09-23')
  },
  {
    id: 'budget-003',
    name: 'Display Retargeting',
    category: 'display',
    monthlyBudget: 8000,
    currentSpend: 5200,
    previousMonthSpend: 7100,
    projectedSpend: 6800,
    startDate: new Date('2025-09-01'),
    endDate: new Date('2025-10-31'),
    status: 'under-budget',
    lastUpdated: new Date('2025-09-23')
  },
  {
    id: 'budget-004',
    name: 'Email Marketing Automation',
    category: 'email',
    monthlyBudget: 3000,
    currentSpend: 2700,
    previousMonthSpend: 2900,
    projectedSpend: 2950,
    startDate: new Date('2025-09-01'),
    endDate: new Date('2025-12-31'),
    status: 'on-track',
    lastUpdated: new Date('2025-09-23')
  },
  {
    id: 'budget-005',
    name: 'Influencer Partnerships',
    category: 'influencer',
    monthlyBudget: 12000,
    currentSpend: 10800,
    previousMonthSpend: 9500,
    projectedSpend: 13200,
    startDate: new Date('2025-09-01'),
    endDate: new Date('2025-11-30'),
    status: 'at-risk',
    lastUpdated: new Date('2025-09-23')
  },
  {
    id: 'budget-006',
    name: 'Content Creation & Distribution',
    category: 'content',
    monthlyBudget: 6000,
    currentSpend: 4200,
    previousMonthSpend: 5800,
    projectedSpend: 5500,
    startDate: new Date('2025-09-01'),
    endDate: new Date('2025-12-31'),
    status: 'under-budget',
    lastUpdated: new Date('2025-09-23')
  }
]

// Generate heatmap data for the current month
const generateHeatmapData = (): BudgetHeatmapData[] => {
  const data: BudgetHeatmapData[] = []
  const startDate = new Date('2025-09-01')
  const endDate = new Date('2025-09-30')
  
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    mockCampaignBudgets.forEach(budget => {
      const dailyBudget = budget.monthlyBudget / 30
      const dailySpend = (budget.currentSpend / 23) * (0.8 + Math.random() * 0.4) // Add some variation
      const utilization = dailySpend / dailyBudget
      
      data.push({
        campaign: budget.name,
        date: d.toISOString().split('T')[0],
        spend: dailySpend,
        budget: dailyBudget,
        utilization: utilization,
        category: budget.category
      })
    })
  }
  
  return data
}

const BudgetStatusSummary = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'quarter'>('month')
  const [selectedCategory, setSelectedCategory] = useState<BudgetCategory | 'all'>('all')

  const budgetSummary: BudgetSummary = useMemo(() => {
    const filteredBudgets = selectedCategory === 'all' 
      ? mockCampaignBudgets 
      : mockCampaignBudgets.filter(b => b.category === selectedCategory)

    const totalMonthlyBudget = filteredBudgets.reduce((sum, budget) => sum + budget.monthlyBudget, 0)
    const totalCurrentSpend = filteredBudgets.reduce((sum, budget) => sum + budget.currentSpend, 0)
    const totalRemainingBudget = totalMonthlyBudget - totalCurrentSpend
    const utilizationRate = (totalCurrentSpend / totalMonthlyBudget) * 100
    const campaignsOverBudget = filteredBudgets.filter(b => b.status === 'over-budget').length
    const campaignsUnderBudget = filteredBudgets.filter(b => b.status === 'under-budget').length
    const projectedMonthEndSpend = filteredBudgets.reduce((sum, budget) => sum + budget.projectedSpend, 0)
    const averageDailySpend = totalCurrentSpend / 23 // 23 days into September

    return {
      totalMonthlyBudget,
      totalCurrentSpend,
      totalRemainingBudget,
      utilizationRate,
      campaignsOverBudget,
      campaignsUnderBudget,
      projectedMonthEndSpend,
      averageDailySpend
    }
  }, [selectedCategory])

  const heatmapData = useMemo(() => generateHeatmapData(), [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  const getBudgetStatusIcon = (status: string) => {
    switch (status) {
      case 'over-budget':
        return <ExclamationTriangleIcon className="h-4 w-4 text-red-600" />
      case 'at-risk':
        return <ExclamationTriangleIcon className="h-4 w-4 text-yellow-600" />
      case 'under-budget':
        return <ArrowTrendingDownIcon className="h-4 w-4 text-blue-600" />
      default:
        return <ArrowTrendingUpIcon className="h-4 w-4 text-green-600" />
    }
  }

  const getCategoryConfig = (category: BudgetCategory) => {
    return BUDGET_CATEGORIES.find(c => c.value === category)
  }

  const getStatusConfig = (status: string) => {
    return BUDGET_STATUSES.find(s => s.value === status)
  }

  // Get unique dates for heatmap columns (last 7 days)
  const recentDates = Array.from(new Set(heatmapData.map(d => d.date)))
    .sort()
    .slice(-7)

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-gray-900 flex items-center">
              <CurrencyDollarIcon className="h-4 w-4 mr-2 text-green-600" />
              Campaign Budget Status
            </h3>
            <p className="text-xs text-gray-600 mt-1">Monthly budget tracking</p>
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as BudgetCategory | 'all')}
              className="text-xs border border-gray-300 rounded-md px-2 py-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Categories</option>
              {BUDGET_CATEGORIES.map(category => (
                <option key={category.value} value={category.value}>
                  {category.icon} {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Budget Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-blue-800">Total Budget</p>
                <p className="text-sm font-bold text-blue-900">{formatCurrency(budgetSummary.totalMonthlyBudget)}</p>
              </div>
              <CurrencyDollarIcon className="h-5 w-5 text-blue-600" />
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-3 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-green-800">Current Spend</p>
                <p className="text-sm font-bold text-green-900">{formatCurrency(budgetSummary.totalCurrentSpend)}</p>
              </div>
              <ChartBarIcon className="h-5 w-5 text-green-600" />
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-purple-800">Utilization</p>
                <p className="text-sm font-bold text-purple-900">{formatPercentage(budgetSummary.utilizationRate)}</p>
              </div>
              <ArrowTrendingUpIcon className="h-5 w-5 text-purple-600" />
            </div>
          </div>

          <div className="bg-orange-50 rounded-lg p-3 border border-orange-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-orange-800">Remaining</p>
                <p className="text-sm font-bold text-orange-900">{formatCurrency(budgetSummary.totalRemainingBudget)}</p>
              </div>
              <CalendarDaysIcon className="h-5 w-5 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Budget Status Alert */}
        {budgetSummary.utilizationRate > 90 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <div className="flex items-center">
              <ExclamationTriangleIcon className="h-4 w-4 text-red-600 mr-2" />
              <div>
                <h4 className="text-xs font-medium text-red-800">Budget Alert</h4>
                <p className="text-xs text-red-700">
                  You've used {formatPercentage(budgetSummary.utilizationRate)} of your monthly budget. 
                  {budgetSummary.campaignsOverBudget > 0 && ` ${budgetSummary.campaignsOverBudget} campaign(s) are over budget.`}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Campaign Budget Breakdown */}
        <div>
          <h4 className="text-xs font-medium text-gray-900 mb-2">Campaign Breakdown</h4>
          <div className="space-y-2">
            {mockCampaignBudgets
              .filter(budget => selectedCategory === 'all' || budget.category === selectedCategory)
              .slice(0, 3) // Show only top 3 campaigns for summary
              .map(budget => {
                const categoryConfig = getCategoryConfig(budget.category)
                const statusConfig = getStatusConfig(budget.status)
                const utilizationPercentage = (budget.currentSpend / budget.monthlyBudget) * 100
                
                return (
                  <div key={budget.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-2 flex-1">
                      <div className={`w-6 h-6 ${categoryConfig?.color} rounded-lg flex items-center justify-center text-white text-xs`}>
                        {categoryConfig?.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h5 className="text-xs font-medium text-gray-900">{budget.name}</h5>
                          {getBudgetStatusIcon(budget.status)}
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-gray-600">
                          <span>{formatCurrency(budget.currentSpend)} / {formatCurrency(budget.monthlyBudget)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <p className="text-xs font-medium text-gray-900">
                          {formatPercentage(utilizationPercentage)}
                        </p>
                      </div>
                      <div className="w-16">
                        <div className="bg-gray-200 rounded-full h-1.5">
                          <div
                            className={`h-1.5 rounded-full ${
                              utilizationPercentage > 100 ? 'bg-red-500' :
                              utilizationPercentage > 85 ? 'bg-yellow-500' :
                              'bg-green-500'
                            }`}
                            style={{ width: `${Math.min(utilizationPercentage, 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
            }
            {/* View all campaigns link */}
            {mockCampaignBudgets.filter(budget => selectedCategory === 'all' || budget.category === selectedCategory).length > 3 && (
              <div className="text-center pt-2">
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                  View all {mockCampaignBudgets.filter(budget => selectedCategory === 'all' || budget.category === selectedCategory).length} campaigns →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer with projection */}
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center justify-between text-xs">
            <div>
              <span className="text-gray-600">Projected: </span>
              <span className="font-medium text-gray-900">{formatCurrency(budgetSummary.projectedMonthEndSpend)}</span>
            </div>
            <div>
              <span className="text-gray-600">Daily avg: </span>
              <span className="font-medium text-gray-900">{formatCurrency(budgetSummary.averageDailySpend)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BudgetStatusSummary
