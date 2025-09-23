'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import EnhancedMetricCard from '@/components/EnhancedMetricCard'
import TicketCreationForm from '@/components/TicketCreationForm'
import { 
  InboxIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  UserGroupIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  StarIcon,
  PlusIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  EllipsisVerticalIcon,
  PaperClipIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline'
import { 
  Ticket, 
  TicketMetrics, 
  TicketFormData,
  TICKET_TYPES, 
  TICKET_PRIORITIES, 
  TICKET_STATUSES,
  TICKET_CATEGORIES,
  TicketType,
  TicketPriority,
  TicketStatus
} from '@/types/ticketing'

// Mock data for demonstration
const mockTickets: Ticket[] = [
  {
    id: 'TK-001',
    title: 'New Product Launch Campaign',
    description: 'Create comprehensive marketing campaign for Q1 product launch including social media, email, and web content.',
    type: 'new-campaign',
    priority: 'high',
    status: 'in-progress',
    assignee: 'Sarah Johnson',
    requester: 'John Smith',
    requestDate: new Date('2025-01-15'),
    dueDate: new Date('2025-02-15'),
    lastUpdated: new Date('2025-01-20'),
    tags: ['product-launch', 'Q1', 'multi-channel'],
    comments: [],
    estimatedHours: 40,
    actualHours: 15,
    businessImpact: 'high',
    category: 'marketing'
  },
  {
    id: 'TK-002',
    title: 'Website Header Design Update',
    description: 'Redesign the main website header to improve user experience and conversion rates.',
    type: 'web-update',
    priority: 'medium',
    status: 'pending-review',
    assignee: 'Mike Chen',
    requester: 'Lisa Anderson',
    requestDate: new Date('2025-01-18'),
    dueDate: new Date('2025-01-25'),
    lastUpdated: new Date('2025-01-22'),
    tags: ['website', 'UX', 'conversion'],
    comments: [],
    estimatedHours: 12,
    actualHours: 10,
    businessImpact: 'medium',
    category: 'creative'
  },
  {
    id: 'TK-003',
    title: 'Social Media Content Calendar',
    description: 'Create content calendar for February social media posts across all platforms.',
    type: 'content-creation',
    priority: 'medium',
    status: 'open',
    requester: 'Emma Wilson',
    requestDate: new Date('2025-01-22'),
    dueDate: new Date('2025-01-30'),
    lastUpdated: new Date('2025-01-22'),
    tags: ['social-media', 'content-calendar', 'february'],
    comments: [],
    estimatedHours: 8,
    businessImpact: 'medium',
    category: 'content'
  },
  {
    id: 'TK-004',
    title: 'Email Template Bug Fix',
    description: 'Fix rendering issues in email templates on Outlook clients.',
    type: 'bug-report',
    priority: 'urgent',
    status: 'in-progress',
    assignee: 'Alex Rodriguez',
    requester: 'David Kim',
    requestDate: new Date('2025-01-23'),
    dueDate: new Date('2025-01-24'),
    lastUpdated: new Date('2025-01-23'),
    tags: ['email', 'bug', 'outlook'],
    comments: [],
    estimatedHours: 4,
    actualHours: 2,
    businessImpact: 'high',
    category: 'technical'
  },
  {
    id: 'TK-005',
    title: 'Q4 Performance Analytics Report',
    description: 'Generate comprehensive performance report for Q4 marketing activities.',
    type: 'analytics-report',
    priority: 'high',
    status: 'completed',
    assignee: 'Jennifer Lopez',
    requester: 'Robert Brown',
    requestDate: new Date('2025-01-10'),
    dueDate: new Date('2025-01-20'),
    completedDate: new Date('2025-01-19'),
    lastUpdated: new Date('2025-01-19'),
    tags: ['Q4', 'analytics', 'report'],
    comments: [],
    estimatedHours: 16,
    actualHours: 14,
    businessImpact: 'high',
    category: 'analytics',
    satisfactionRating: 5
  },
  {
    id: 'TK-006',
    title: 'Brand Logo Refresh',
    description: 'Update company logo design to reflect new brand guidelines.',
    type: 'design-request',
    priority: 'low',
    status: 'pending-approval',
    assignee: 'Creative Team',
    requester: 'Marketing Director',
    requestDate: new Date('2025-01-12'),
    dueDate: new Date('2025-02-28'),
    lastUpdated: new Date('2025-01-21'),
    tags: ['logo', 'brand', 'design'],
    comments: [],
    estimatedHours: 24,
    actualHours: 18,
    businessImpact: 'medium',
    category: 'creative'
  }
]

const ticketMetrics: TicketMetrics = {
  totalTickets: 156,
  openTickets: 23,
  inProgressTickets: 12,
  completedTickets: 121,
  avgResolutionTime: 3.2, // days
  avgResponseTime: 0.8, // hours
  satisfactionRating: 4.6,
  slaCompliance: 94.2,
  ticketsByPriority: {
    low: 45,
    medium: 67,
    high: 32,
    urgent: 8,
    critical: 4
  },
  ticketsByType: {
    'new-campaign': 18,
    'content-creation': 34,
    'web-update': 23,
    'design-request': 28,
    'bug-report': 12,
    'feature-request': 15,
    'consultation': 8,
    'analytics-report': 9,
    'social-media': 5,
    'email-marketing': 2,
    'seo-optimization': 1,
    'paid-advertising': 1,
    'branding': 0,
    'training': 0,
    'technical-support': 0,
    'other': 0
  },
  ticketsByStatus: {
    open: 23,
    'in-progress': 12,
    'pending-client': 6,
    'pending-review': 4,
    'pending-approval': 3,
    testing: 2,
    completed: 98,
    closed: 23,
    cancelled: 2,
    'on-hold': 1
  },
  monthlyGrowth: 12.5,
  yearlyGrowth: 45.3
}

export default function RequestsPage() {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'tickets' | 'create'>('overview')
  const [filterStatus, setFilterStatus] = useState<TicketStatus | 'all'>('all')
  const [filterPriority, setFilterPriority] = useState<TicketPriority | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFormSubmit = async (formData: TicketFormData) => {
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // In a real app, this would make an API call to create the ticket
      const newTicket: Ticket = {
        id: `TK-${String(mockTickets.length + 1).padStart(3, '0')}`,
        title: formData.title,
        description: formData.description,
        type: formData.type,
        priority: formData.priority,
        status: 'open',
        requester: 'Current User', // Would come from session
        requestDate: new Date(),
        lastUpdated: new Date(),
        tags: formData.tags,
        comments: [],
        estimatedHours: formData.estimatedHours,
        businessImpact: formData.businessImpact,
        category: formData.category,
        dueDate: formData.dueDate
      }
      
      // Add to mock data (in real app, would refetch from API)
      mockTickets.unshift(newTicket)
      
      // Switch to tickets tab to show the new request
      setTimeout(() => {
        setSelectedTab('tickets')
      }, 2500)
      
    } catch (error) {
      console.error('Error creating ticket:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleFormCancel = () => {
    setSelectedTab('overview')
  }

  const filteredTickets = mockTickets.filter(ticket => {
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus
    const matchesPriority = filterPriority === 'all' || ticket.priority === filterPriority
    const matchesSearch = searchQuery === '' || 
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesStatus && matchesPriority && matchesSearch
  })

  const getPriorityConfig = (priority: TicketPriority) => {
    return TICKET_PRIORITIES.find(p => p.value === priority)
  }

  const getStatusConfig = (status: TicketStatus) => {
    return TICKET_STATUSES.find(s => s.value === status)
  }

  const getTypeConfig = (type: TicketType) => {
    return TICKET_TYPES.find(t => t.value === type)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getDaysUntilDue = (dueDate?: Date) => {
    if (!dueDate) return null
    const today = new Date()
    const timeDiff = dueDate.getTime() - today.getTime()
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))
    return daysDiff
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <InboxIcon className="h-8 w-8 mr-3 text-blue-600" />
              Request Management
            </h1>
            <p className="mt-2 text-gray-600">
              Manage marketing requests, track progress, and monitor team performance
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 flex items-center">
              <PlusIcon className="h-5 w-5 mr-2" />
              New Request
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {['overview', 'tickets', 'create'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                  selectedTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'create' ? 'Create Request' : tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Content Based on Selected Tab */}
        {selectedTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              <EnhancedMetricCard
                title="Total Requests"
                value={ticketMetrics.totalTickets.toString()}
                monthlyChange={{ value: `+${ticketMetrics.monthlyGrowth}%`, type: 'increase' }}
                yearlyChange={{ value: `+${ticketMetrics.yearlyGrowth}%`, type: 'increase' }}
                icon={InboxIcon}
                iconBackground="bg-gradient-to-r from-blue-500 to-blue-600"
                description="All requests submitted"
              />

              <EnhancedMetricCard
                title="Open Requests"
                value={ticketMetrics.openTickets.toString()}
                monthlyChange={{ value: '+8.3%', type: 'increase' }}
                yearlyChange={{ value: '+15.7%', type: 'increase' }}
                icon={ClockIcon}
                iconBackground="bg-gradient-to-r from-orange-500 to-red-500"
                description="Pending and in-progress"
              />

              <EnhancedMetricCard
                title="Avg Resolution Time"
                value={`${ticketMetrics.avgResolutionTime} days`}
                monthlyChange={{ value: '-12.5%', type: 'decrease', isPositive: true }}
                yearlyChange={{ value: '-23.1%', type: 'decrease', isPositive: true }}
                icon={ChartBarIcon}
                iconBackground="bg-gradient-to-r from-green-500 to-green-600"
                description="Time to complete requests"
              />

              <EnhancedMetricCard
                title="Client Satisfaction"
                value={`${ticketMetrics.satisfactionRating}/5`}
                monthlyChange={{ value: '+4.2%', type: 'increase' }}
                yearlyChange={{ value: '+8.9%', type: 'increase' }}
                icon={StarIcon}
                iconBackground="bg-gradient-to-r from-purple-500 to-purple-600"
                description="Average satisfaction rating"
              />
            </div>

            {/* Request Overview Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Priority Distribution */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Requests by Priority</h3>
                <div className="space-y-3">
                  {TICKET_PRIORITIES.map((priority) => {
                    const count = ticketMetrics.ticketsByPriority[priority.value]
                    const percentage = (count / ticketMetrics.totalTickets) * 100
                    return (
                      <div key={priority.value} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${priority.color}`}>
                            {priority.label}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-600 w-8">{count}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Status Distribution */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Requests by Status</h3>
                <div className="space-y-3">
                  {TICKET_STATUSES.filter(status => ticketMetrics.ticketsByStatus[status.value] > 0).map((status) => {
                    const count = ticketMetrics.ticketsByStatus[status.value]
                    const percentage = (count / ticketMetrics.totalTickets) * 100
                    return (
                      <div key={status.value} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${status.color}`}>
                            {status.label}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-600 h-2 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-600 w-8">{count}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Recent Requests</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {mockTickets.slice(0, 5).map((ticket) => {
                  const priorityConfig = getPriorityConfig(ticket.priority)
                  const statusConfig = getStatusConfig(ticket.status)
                  const typeConfig = getTypeConfig(ticket.type)
                  const daysUntilDue = getDaysUntilDue(ticket.dueDate)
                  
                  return (
                    <div key={ticket.id} className="p-6 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <h4 className="text-sm font-medium text-gray-900">
                              {ticket.title}
                            </h4>
                            <span className="text-sm text-gray-500">#{ticket.id}</span>
                            {typeConfig && (
                              <span className="text-xs text-gray-400">
                                {typeConfig.icon} {typeConfig.label}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                            {ticket.description}
                          </p>
                          <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500">
                            <span>Requested by {ticket.requester}</span>
                            {ticket.assignee && <span>Assigned to {ticket.assignee}</span>}
                            <span>Updated {formatDate(ticket.lastUpdated)}</span>
                            {daysUntilDue !== null && (
                              <span className={daysUntilDue < 0 ? 'text-red-600' : daysUntilDue <= 2 ? 'text-orange-600' : 'text-gray-500'}>
                                {daysUntilDue < 0 ? `${Math.abs(daysUntilDue)} days overdue` : 
                                 daysUntilDue === 0 ? 'Due today' :
                                 `${daysUntilDue} days remaining`}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {priorityConfig && (
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${priorityConfig.color}`}>
                              {priorityConfig.label}
                            </span>
                          )}
                          {statusConfig && (
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusConfig.color}`}>
                              {statusConfig.label}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'tickets' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <div className="relative">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search requests..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as TicketStatus | 'all')}
                    className="border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Statuses</option>
                    {TICKET_STATUSES.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                  <select
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value as TicketPriority | 'all')}
                    className="border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Priorities</option>
                    {TICKET_PRIORITIES.map((priority) => (
                      <option key={priority.value} value={priority.value}>
                        {priority.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900">
                    <FunnelIcon className="h-4 w-4 mr-1" />
                    Filter
                  </button>
                  <span className="text-sm text-gray-500">
                    {filteredTickets.length} of {mockTickets.length} requests
                  </span>
                </div>
              </div>
            </div>

            {/* Tickets List */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="divide-y divide-gray-200">
                {filteredTickets.map((ticket) => {
                  const priorityConfig = getPriorityConfig(ticket.priority)
                  const statusConfig = getStatusConfig(ticket.status)
                  const typeConfig = getTypeConfig(ticket.type)
                  const daysUntilDue = getDaysUntilDue(ticket.dueDate)
                  
                  return (
                    <div key={ticket.id} className="p-6 hover:bg-gray-50">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-medium text-gray-900">
                              {ticket.title}
                            </h3>
                            <span className="text-sm text-gray-500">#{ticket.id}</span>
                            {typeConfig && (
                              <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                                {typeConfig.icon} {typeConfig.label}
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 mb-3 line-clamp-2">
                            {ticket.description}
                          </p>
                          <div className="flex items-center space-x-6 text-sm text-gray-500">
                            <div className="flex items-center">
                              <UserGroupIcon className="h-4 w-4 mr-1" />
                              <span>Requested by {ticket.requester}</span>
                            </div>
                            {ticket.assignee && (
                              <div className="flex items-center">
                                <span>Assigned to {ticket.assignee}</span>
                              </div>
                            )}
                            <div className="flex items-center">
                              <CalendarDaysIcon className="h-4 w-4 mr-1" />
                              <span>Created {formatDate(ticket.requestDate)}</span>
                            </div>
                            {ticket.dueDate && (
                              <div className="flex items-center">
                                <span className={daysUntilDue && daysUntilDue < 0 ? 'text-red-600' : daysUntilDue && daysUntilDue <= 2 ? 'text-orange-600' : 'text-gray-500'}>
                                  Due {formatDate(ticket.dueDate)}
                                  {daysUntilDue !== null && (
                                    <span className="ml-1">
                                      ({daysUntilDue < 0 ? `${Math.abs(daysUntilDue)} days overdue` : 
                                        daysUntilDue === 0 ? 'today' :
                                        `${daysUntilDue} days`})
                                    </span>
                                  )}
                                </span>
                              </div>
                            )}
                            {ticket.estimatedHours && (
                              <div className="flex items-center">
                                <ClockIcon className="h-4 w-4 mr-1" />
                                <span>{ticket.estimatedHours}h estimated</span>
                              </div>
                            )}
                            {ticket.tags.length > 0 && (
                              <div className="flex items-center space-x-1">
                                {ticket.tags.slice(0, 3).map((tag) => (
                                  <span key={tag} className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                                    {tag}
                                  </span>
                                ))}
                                {ticket.tags.length > 3 && (
                                  <span className="text-xs text-gray-400">+{ticket.tags.length - 3} more</span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 ml-4">
                          {priorityConfig && (
                            <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${priorityConfig.color}`}>
                              {priorityConfig.label}
                            </span>
                          )}
                          {statusConfig && (
                            <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${statusConfig.color}`}>
                              {statusConfig.label}
                            </span>
                          )}
                          <button className="text-gray-400 hover:text-gray-600">
                            <EllipsisVerticalIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'create' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Create New Request</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Submit a new marketing request. Please provide as much detail as possible to help us understand your needs and deliver the best results.
                </p>
              </div>
              <div className="p-6">
                <TicketCreationForm 
                  onSubmit={handleFormSubmit}
                  onCancel={handleFormCancel}
                  isSubmitting={isSubmitting}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
