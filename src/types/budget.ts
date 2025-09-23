// Budget and Campaign Spending Types

export interface CampaignBudget {
  id: string
  name: string
  category: BudgetCategory
  monthlyBudget: number
  currentSpend: number
  previousMonthSpend: number
  projectedSpend: number
  startDate: Date
  endDate: Date
  status: BudgetStatus
  lastUpdated: Date
}

export interface BudgetSummary {
  totalMonthlyBudget: number
  totalCurrentSpend: number
  totalRemainingBudget: number
  utilizationRate: number
  campaignsOverBudget: number
  campaignsUnderBudget: number
  projectedMonthEndSpend: number
  averageDailySpend: number
}

export interface BudgetHeatmapData {
  campaign: string
  date: string
  spend: number
  budget: number
  utilization: number
  category: BudgetCategory
}

export type BudgetCategory = 
  | 'paid-social'
  | 'paid-search'
  | 'display'
  | 'email'
  | 'content'
  | 'influencer'
  | 'events'
  | 'pr'
  | 'other'

export type BudgetStatus = 
  | 'on-track'
  | 'over-budget'
  | 'under-budget'
  | 'at-risk'
  | 'completed'

export const BUDGET_CATEGORIES = [
  { value: 'paid-social', label: 'Paid Social', color: 'bg-blue-500', icon: '📱' },
  { value: 'paid-search', label: 'Paid Search', color: 'bg-green-500', icon: '🔍' },
  { value: 'display', label: 'Display Ads', color: 'bg-purple-500', icon: '🖼️' },
  { value: 'email', label: 'Email Marketing', color: 'bg-yellow-500', icon: '📧' },
  { value: 'content', label: 'Content Marketing', color: 'bg-pink-500', icon: '📝' },
  { value: 'influencer', label: 'Influencer Marketing', color: 'bg-orange-500', icon: '⭐' },
  { value: 'events', label: 'Events & Webinars', color: 'bg-indigo-500', icon: '🎪' },
  { value: 'pr', label: 'PR & Communications', color: 'bg-red-500', icon: '📢' },
  { value: 'other', label: 'Other', color: 'bg-gray-500', icon: '💼' }
] as const

export const BUDGET_STATUSES = [
  { value: 'on-track', label: 'On Track', color: 'bg-green-100 text-green-800' },
  { value: 'over-budget', label: 'Over Budget', color: 'bg-red-100 text-red-800' },
  { value: 'under-budget', label: 'Under Budget', color: 'bg-blue-100 text-blue-800' },
  { value: 'at-risk', label: 'At Risk', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'completed', label: 'Completed', color: 'bg-gray-100 text-gray-800' }
] as const
