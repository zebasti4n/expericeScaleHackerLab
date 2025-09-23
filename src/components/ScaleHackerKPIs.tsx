'use client'

import { useState } from 'react'
import { 
  CurrencyDollarIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  PlayIcon,
  CalendarIcon,
  EyeIcon,
  UserGroupIcon,
  CursorArrowRaysIcon
} from '@heroicons/react/24/outline'

interface KPIMetric {
  id: number
  metric: string
  coefficient: number
  class: 'BRAND' | 'GROWTH' | 'REVENUE'
  type: 'BINARIO (S/N)' | 'MONTO $' | 'NUMÉRICO' | 'PORCENTUAL' | 'OTRO'
  impact: number
  source: string
  target: number
  actual: number
  weight: number
  status: 'completed' | 'pending' | 'in-progress' | 'failed'
  trend: 'up' | 'down' | 'stable'
}

interface MonthlyKPIs {
  month: string
  year: number
  metrics: KPIMetric[]
  totalBudget: number
  currency: string
  approval: {
    client: boolean
    agency: boolean
  }
}

export default function ScaleHackerKPIs() {
  const [selectedMonth, setSelectedMonth] = useState<string>('JULIO 2025')
  const [selectedClass, setSelectedClass] = useState<string>('ALL')

  // KPI data based on the Excel file structure
  const monthlyKPIs: MonthlyKPIs[] = [
    {
      month: 'JULIO',
      year: 2025,
      totalBudget: 2000,
      currency: '$USD',
      approval: {
        client: true,
        agency: true
      },
      metrics: [
        {
          id: 1,
          metric: 'Consultoría inicial: Desarrollo Taller de Marca',
          coefficient: 0.2,
          class: 'BRAND',
          type: 'BINARIO (S/N)',
          impact: 0,
          source: 'Cliente',
          target: 1,
          actual: 1,
          weight: 0.2,
          status: 'completed',
          trend: 'stable'
        },
        {
          id: 2,
          metric: 'Consultoría inicial: Entrega de PMD',
          coefficient: 0.5,
          class: 'BRAND',
          type: 'BINARIO (S/N)',
          impact: 0,
          source: 'Cliente',
          target: 1,
          actual: 1,
          weight: 0.5,
          status: 'completed',
          trend: 'stable'
        },
        {
          id: 3,
          metric: 'Consultoría inicial: Entrega y aprobación KPIs',
          coefficient: 0.3,
          class: 'BRAND',
          type: 'BINARIO (S/N)',
          impact: 0,
          source: 'Cliente',
          target: 1,
          actual: 1,
          weight: 0.3,
          status: 'completed',
          trend: 'stable'
        }
      ]
    },
    {
      month: 'AGOSTO',
      year: 2025,
      totalBudget: 2000,
      currency: '$USD',
      approval: {
        client: false,
        agency: false
      },
      metrics: [
        {
          id: 1,
          metric: 'Campañas encendidas en Google Ads',
          coefficient: 0.3,
          class: 'GROWTH',
          type: 'BINARIO (S/N)',
          impact: 0,
          source: 'Google Ads',
          target: 1,
          actual: 0,
          weight: 0,
          status: 'failed',
          trend: 'down'
        },
        {
          id: 2,
          metric: 'Campañas encendidas en Social Ads',
          coefficient: 0.3,
          class: 'GROWTH',
          type: 'BINARIO (S/N)',
          impact: 0,
          source: 'Social Ads',
          target: 1,
          actual: 0,
          weight: 0,
          status: 'failed',
          trend: 'down'
        },
        {
          id: 3,
          metric: 'Conversiones en campaña de Google Ads',
          coefficient: 0.25,
          class: 'GROWTH',
          type: 'NUMÉRICO',
          impact: 50,
          source: 'Google Ads',
          target: 15,
          actual: 8,
          weight: 0.13,
          status: 'in-progress',
          trend: 'up'
        },
        {
          id: 4,
          metric: 'Conversiones en campaña de Meta Ads',
          coefficient: 0.2,
          class: 'GROWTH',
          type: 'NUMÉRICO',
          impact: 40,
          source: 'Meta Ads',
          target: 12,
          actual: 18,
          weight: 0.3,
          status: 'completed',
          trend: 'up'
        },
        {
          id: 5,
          metric: 'Costo por conversión',
          coefficient: 0.15,
          class: 'REVENUE',
          type: 'MONTO $',
          impact: 25,
          source: 'Google & Social Ads',
          target: 45,
          actual: 38,
          weight: 0.12,
          status: 'in-progress',
          trend: 'down'
        }
      ]
    }
  ]

  // Additional KPI metrics from the DATA sheet
  const availableMetrics = [
    'Actividades en Sitio Web (Web Master)',
    'Alcance de campañas',
    'Brand Engagement Score',
    'Calidad del diseño (1-10)',
    'Cambios en el Sitio Web (Web Master)',
    'Clics en campaña Google Ads',
    'Conversaciones al WhatsApp',
    'Conversiones',
    'Conversiones en campaña de Google Ads',
    'Conversiones en campaña de LinkedIn Ads',
    'Conversiones en campaña de Meta Ads',
    'Conversiones en la Web',
    'Costo por conversión'
  ]

  const getCurrentMonthData = () => {
    return monthlyKPIs.find(month => 
      `${month.month} ${month.year}` === selectedMonth
    ) || monthlyKPIs[0]
  }

  const getFilteredMetrics = () => {
    const currentData = getCurrentMonthData()
    if (selectedClass === 'ALL') {
      return currentData.metrics
    }
    return currentData.metrics.filter(metric => metric.class === selectedClass)
  }

  const getClassColor = (className: string) => {
    switch (className) {
      case 'BRAND': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'GROWTH': return 'bg-green-100 text-green-800 border-green-200'
      case 'REVENUE': return 'bg-purple-100 text-purple-800 border-purple-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'in-progress': return 'bg-yellow-100 text-yellow-800'
      case 'pending': return 'bg-gray-100 text-gray-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircleIcon
      case 'in-progress': return ClockIcon
      case 'pending': return ClockIcon
      case 'failed': return XCircleIcon
      default: return ClockIcon
    }
  }

  const currentData = getCurrentMonthData()
  const filteredMetrics = getFilteredMetrics()
  
  // Calculate summary statistics
  const totalWeight = filteredMetrics.reduce((sum, metric) => sum + metric.weight, 0)
  const completedMetrics = filteredMetrics.filter(m => m.status === 'completed').length
  const totalMetrics = filteredMetrics.length
  const completionRate = totalMetrics > 0 ? (completedMetrics / totalMetrics) * 100 : 0

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold">SCALE HACKER LAB - KPIs Dashboard</h1>
            <p className="text-blue-100 mt-1">Q3 2025 Performance Tracking</p>
          </div>
          <div className="mt-4 md:mt-0 flex flex-col items-end">
            <div className="text-right">
              <p className="text-sm text-blue-100">Monthly Ad Budget</p>
              <p className="text-xl font-bold">{currentData.currency} {currentData.totalBudget.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-4 rounded-lg shadow border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
              <select 
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {monthlyKPIs.map(month => (
                  <option key={`${month.month}-${month.year}`} value={`${month.month} ${month.year}`}>
                    {month.month} {month.year}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class Filter</label>
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="ALL">All Classes</option>
                <option value="BRAND">Brand</option>
                <option value="GROWTH">Growth</option>
                <option value="REVENUE">Revenue</option>
              </select>
            </div>
          </div>

          {/* Approval Status */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Client Approval:</span>
              {currentData.approval.client ? (
                <CheckCircleIcon className="w-5 h-5 text-green-500" />
              ) : (
                <XCircleIcon className="w-5 h-5 text-red-500" />
              )}
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Agency Approval:</span>
              {currentData.approval.agency ? (
                <CheckCircleIcon className="w-5 h-5 text-green-500" />
              ) : (
                <XCircleIcon className="w-5 h-5 text-red-500" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="flex items-center">
            <ChartBarIcon className="w-8 h-8 text-blue-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Total Metrics</p>
              <p className="text-lg font-bold text-gray-900">{totalMetrics}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="flex items-center">
            <CheckCircleIcon className="w-8 h-8 text-green-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-lg font-bold text-gray-900">{completedMetrics}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="flex items-center">
            <ArrowTrendingUpIcon className="w-8 h-8 text-purple-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Completion Rate</p>
              <p className="text-lg font-bold text-gray-900">{completionRate.toFixed(1)}%</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow border">
          <div className="flex items-center">
            <CurrencyDollarIcon className="w-8 h-8 text-orange-500" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Total Weight</p>
              <p className="text-lg font-bold text-gray-900">{totalWeight.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* KPIs Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">
            KPI Metrics - {selectedMonth}
          </h2>
          <p className="text-sm text-gray-500">
            Performance tracking and measurement results
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Metric
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Class
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Target
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actual
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Weight
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Source
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredMetrics.map((metric) => {
                const StatusIcon = getStatusIcon(metric.status)
                const performance = metric.target > 0 ? (metric.actual / metric.target) * 100 : 0
                
                return (
                  <tr key={metric.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {metric.metric}
                      </div>
                      <div className="text-xs text-gray-500">
                        Coefficient: {metric.coefficient}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getClassColor(metric.class)}`}>
                        {metric.class}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {metric.type}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {metric.target}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {metric.actual}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className={`h-2 rounded-full ${
                              performance >= 100 ? 'bg-green-500' : 
                              performance >= 75 ? 'bg-yellow-500' : 
                              'bg-red-500'
                            }`}
                            style={{ width: `${Math.min(performance, 100)}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">
                          {performance.toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {metric.weight.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(metric.status)}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {metric.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {metric.source}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Available Metrics Reference */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Available Metrics Library</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {availableMetrics.map((metric, index) => (
            <div key={index} className="flex items-center p-2 bg-gray-50 rounded text-sm text-gray-700">
              <ChartBarIcon className="w-4 h-4 text-gray-400 mr-2" />
              {metric}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
