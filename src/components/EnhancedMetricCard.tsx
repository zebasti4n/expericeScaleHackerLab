'use client'

import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline'

interface MetricChange {
  value: string
  type: 'increase' | 'decrease'
  isPositive?: boolean
}

interface EnhancedMetricCardProps {
  title: string
  value: string
  monthlyChange?: MetricChange
  yearlyChange?: MetricChange
  icon?: React.ComponentType<{ className?: string }>
  iconBackground?: string
  emoji?: string
  description?: string
}

export default function EnhancedMetricCard({
  title,
  value,
  monthlyChange,
  yearlyChange,
  icon: Icon,
  iconBackground = 'bg-gradient-to-r from-blue-500 to-blue-600',
  emoji,
  description
}: EnhancedMetricCardProps) {
  const getChangeColor = (change: MetricChange) => {
    if (change.isPositive !== undefined) {
      return change.isPositive ? 'text-green-600' : 'text-red-600'
    }
    return change.type === 'increase' ? 'text-green-600' : 'text-red-600'
  }

  const getChangeIcon = (change: MetricChange) => {
    if (change.isPositive !== undefined) {
      return change.isPositive ? ArrowTrendingUpIcon : ArrowTrendingDownIcon
    }
    return change.type === 'increase' ? ArrowTrendingUpIcon : ArrowTrendingDownIcon
  }

  const renderChangeMetric = (change: MetricChange, label: string) => {
    const ChangeIcon = getChangeIcon(change)
    const colorClass = getChangeColor(change)
    
    return (
      <div className={`flex items-center text-xs ${colorClass}`}>
        <ChangeIcon className="h-3 w-3 mr-1" />
        <span className="font-medium">{change.value}</span>
        <span className="text-gray-500 ml-1">{label}</span>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <div className="p-6">
        <div className="flex items-start space-x-4">
          {/* Icon Section */}
          <div className="flex-shrink-0">
            {Icon ? (
              <div className={`w-12 h-12 ${iconBackground} rounded-lg flex items-center justify-center shadow-sm`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
            ) : emoji ? (
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl">
                {emoji}
              </div>
            ) : (
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-gray-400 rounded"></div>
              </div>
            )}
          </div>
          
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="mb-2">
              <h3 className="text-sm font-medium text-gray-600 truncate">{title}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
            </div>
            
            {/* Growth Metrics */}
            {(monthlyChange || yearlyChange) && (
              <div className="space-y-1">
                {monthlyChange && renderChangeMetric(monthlyChange, 'vs last month')}
                {yearlyChange && renderChangeMetric(yearlyChange, 'vs last year')}
              </div>
            )}
            
            {/* Description */}
            {description && (
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
