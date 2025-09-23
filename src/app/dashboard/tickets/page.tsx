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
  ChatBubbleLeftRightIcon,
  UserIcon,
  BellIcon,
  DocumentTextIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  HandRaisedIcon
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

// Enhanced mock data with customer actions
const mockTickets: Ticket[] = [
  {
    id: 'TK-001',
    title: 'New Product Launch Campaign',
    description: 'Create comprehensive marketing campaign for Q1 product launch including social media, email, and web content.',
    type: 'new-campaign',
    priority: 'high',
    status: 'pending-client',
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
    category: 'marketing',
    customerAction: {
      required: true,
      type: 'approval',
      description: 'Please review and approve the proposed campaign strategy and budget allocation.'
    }
  },
  {
    id: 'TK-002',
    title: 'Website Header Design Update',
    description: 'Redesign the main website header to improve user experience and conversion rates.',
    type: 'web-update',
    priority: 'medium',
    status: 'in-progress',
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
    status: 'pending-client',
    requester: 'Emma Wilson',
    requestDate: new Date('2025-01-22'),
    dueDate: new Date('2025-01-30'),
    lastUpdated: new Date('2025-01-22'),
    tags: ['social-media', 'content-calendar', 'february'],
    comments: [],
    estimatedHours: 8,
    businessImpact: 'medium',
    category: 'content',
    customerAction: {
      required: true,
      type: 'feedback',
      description: 'Please provide feedback on the proposed content themes and posting schedule.'
    }
  },
  {
    id: 'TK-004',
    title: 'Email Template Bug Fix',
    description: 'Fix rendering issues in email templates on Outlook clients.',
    type: 'bug-report',
    priority: 'urgent',
    status: 'testing',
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
    category: 'technical',
    customerAction: {
      required: true,
      type: 'testing',
      description: 'Please test the fixed email templates and confirm they display correctly.'
    }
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
    category: 'creative',
    customerAction: {
      required: true,
      type: 'approval',
      description: 'Please review the logo concepts and approve your preferred design direction.'
    }
  }
]

const ticketMetrics: TicketMetrics = {
  totalTickets: 156,
  openTickets: 23,
  inProgressTickets: 12,
  completedTickets: 121,
  avgResolutionTime: 3.2,
  avgResponseTime: 0.8,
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

// Customer-specific metrics
const customerMetrics = {
  myActiveTickets: 4,
  actionRequired: 3,
  awaitingResponse: 2,
  completedThisMonth: 8
}

export default function TicketsPage() {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'all-tickets' | 'my-tickets' | 'create'>('overview')
  const [filterStatus, setFilterStatus] = useState<TicketStatus | 'all'>('all')
  const [filterPriority, setFilterPriority] = useState<TicketPriority | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [viewMode, setViewMode] = useState<'admin' | 'customer'>('customer') // Default to customer view

  const handleFormSubmit = async (formData: TicketFormData) => {
    setIsSubmitting(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const newTicket: Ticket = {
        id: `TK-${String(mockTickets.length + 1).padStart(3, '0')}`,
        title: formData.title,
        description: formData.description,
        type: formData.type,
        priority: formData.priority,
        status: 'open',
        requester: 'Current User',
        requestDate: new Date(),
        lastUpdated: new Date(),
        tags: formData.tags,
        comments: [],
        estimatedHours: formData.estimatedHours,
        businessImpact: formData.businessImpact,
        category: formData.category,
        dueDate: formData.dueDate
      }
      
      mockTickets.unshift(newTicket)
      
      setTimeout(() => {
        setSelectedTab('my-tickets')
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

  // Customer's tickets (assuming current user is the requester)
  const myTickets = mockTickets.filter(ticket => ticket.requester === 'John Smith' || ticket.requester === 'Current User')
  const actionRequiredTickets = myTickets.filter(ticket => ticket.customerAction?.required)
  const urgentTickets = myTickets.filter(ticket => ticket.priority === 'urgent' || ticket.priority === 'critical')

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

  const handleCustomerAction = (ticketId: string, action: string) => {
    console.log(`Customer action: ${action} for ticket ${ticketId}`)
    // In real implementation, this would call an API
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header with view toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <InboxIcon className="h-8 w-8 mr-3 text-blue-600" />
              Ticket Management
            </h1>
            <p className="mt-2 text-gray-600">
              {viewMode === 'customer' 
                ? 'Track your requests and take required actions'
                : 'Manage all tickets, track progress, and monitor team performance'
              }
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('customer')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'customer' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <UserIcon className="h-4 w-4 mr-1 inline" />
                Customer
              </button>
              <button
                onClick={() => setViewMode('admin')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'admin' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <UserGroupIcon className="h-4 w-4 mr-1 inline" />
                Admin
              </button>
            </div>
            <button 
              onClick={() => setSelectedTab('create')}
              className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 flex items-center"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              New Ticket
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {viewMode === 'customer' ? (
              ['overview', 'my-tickets', 'create'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab as any)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                    selectedTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab === 'create' ? 'Create Ticket' : 
                   tab === 'my-tickets' ? 'My Tickets' : tab}
                </button>
              ))
            ) : (
              ['overview', 'all-tickets', 'create'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab as any)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                    selectedTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab === 'create' ? 'Create Ticket' : 
                   tab === 'all-tickets' ? 'All Tickets' : tab}
                </button>
              ))
            )}
          </nav>
        </div>

        {/* Content Based on Selected Tab and View Mode */}
        {selectedTab === 'overview' && (
          <div className="space-y-6">
            {viewMode === 'customer' ? (
              <>
                {/* Customer Overview */}
                {/* Action Required Alerts */}
                {actionRequiredTickets.length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <BellIcon className="h-5 w-5 text-red-600 mr-2" />
                      <h3 className="text-lg font-medium text-red-800">Action Required</h3>
                    </div>
                    <p className="mt-1 text-sm text-red-700">
                      You have {actionRequiredTickets.length} ticket{actionRequiredTickets.length !== 1 ? 's' : ''} requiring your attention.
                    </p>
                    <div className="mt-3 space-y-2">
                      {actionRequiredTickets.map((ticket) => (
                        <div key={ticket.id} className="flex items-center justify-between bg-white rounded-md p-3">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{ticket.title}</h4>
                            <p className="text-sm text-gray-600">{ticket.customerAction?.description}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                              {ticket.customerAction?.type}
                            </span>
                            <button
                              onClick={() => handleCustomerAction(ticket.id, ticket.customerAction?.type || '')}
                              className="bg-red-600 text-white px-3 py-1 text-sm rounded-md hover:bg-red-700"
                            >
                              Take Action
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Customer Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                  <EnhancedMetricCard
                    title="My Active Tickets"
                    value={customerMetrics.myActiveTickets.toString()}
                    icon={InboxIcon}
                    iconBackground="bg-gradient-to-r from-blue-500 to-blue-600"
                    description="Currently open requests"
                  />

                  <EnhancedMetricCard
                    title="Action Required"
                    value={customerMetrics.actionRequired.toString()}
                    icon={ExclamationTriangleIcon}
                    iconBackground="bg-gradient-to-r from-red-500 to-red-600"
                    description="Awaiting your response"
                  />

                  <EnhancedMetricCard
                    title="Awaiting Response"
                    value={customerMetrics.awaitingResponse.toString()}
                    icon={ClockIcon}
                    iconBackground="bg-gradient-to-r from-orange-500 to-yellow-500"
                    description="Being worked on"
                  />

                  <EnhancedMetricCard
                    title="Completed This Month"
                    value={customerMetrics.completedThisMonth.toString()}
                    icon={CheckCircleIcon}
                    iconBackground="bg-gradient-to-r from-green-500 to-green-600"
                    description="Successfully delivered"
                  />
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button
                      onClick={() => setSelectedTab('create')}
                      className="flex items-center p-4 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors"
                    >
                      <PlusIcon className="h-8 w-8 text-blue-600 mr-3" />
                      <div className="text-left">
                        <h4 className="font-medium text-gray-900">New Request</h4>
                        <p className="text-sm text-gray-600">Submit new ticket</p>
                      </div>
                    </button>
                    
                    <button className="flex items-center p-4 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors">
                      <DocumentTextIcon className="h-8 w-8 text-green-600 mr-3" />
                      <div className="text-left">
                        <h4 className="font-medium text-gray-900">View Reports</h4>
                        <p className="text-sm text-gray-600">Check completed work</p>
                      </div>
                    </button>
                    
                    <button className="flex items-center p-4 bg-purple-50 rounded-lg border border-purple-200 hover:bg-purple-100 transition-colors">
                      <ChatBubbleLeftRightIcon className="h-8 w-8 text-purple-600 mr-3" />
                      <div className="text-left">
                        <h4 className="font-medium text-gray-900">Contact Support</h4>
                        <p className="text-sm text-gray-600">Get help or ask questions</p>
                      </div>
                    </button>
                    
                    <button className="flex items-center p-4 bg-orange-50 rounded-lg border border-orange-200 hover:bg-orange-100 transition-colors">
                      <HandRaisedIcon className="h-8 w-8 text-orange-600 mr-3" />
                      <div className="text-left">
                        <h4 className="font-medium text-gray-900">Provide Feedback</h4>
                        <p className="text-sm text-gray-600">Rate completed work</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Recent Tickets */}
                <div className="bg-white rounded-lg shadow">
                  <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-medium text-gray-900">Recent Tickets</h3>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {myTickets.slice(0, 3).map((ticket) => {
                      const priorityConfig = getPriorityConfig(ticket.priority)
                      const statusConfig = getStatusConfig(ticket.status)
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
                                {ticket.customerAction?.required && (
                                  <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                                    Action Required
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                                {ticket.description}
                              </p>
                              <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500">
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
                              {ticket.customerAction?.required && (
                                <button
                                  onClick={() => handleCustomerAction(ticket.id, ticket.customerAction?.type || '')}
                                  className="bg-blue-600 text-white px-3 py-1 text-xs rounded-md hover:bg-blue-700"
                                >
                                  {ticket.customerAction.type === 'approval' ? 'Review' :
                                   ticket.customerAction.type === 'feedback' ? 'Provide Feedback' :
                                   ticket.customerAction.type === 'testing' ? 'Test' : 'Action'}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Admin Overview - Original Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                  <EnhancedMetricCard
                    title="Total Tickets"
                    value={ticketMetrics.totalTickets.toString()}
                    monthlyChange={{ value: `+${ticketMetrics.monthlyGrowth}%`, type: 'increase' }}
                    yearlyChange={{ value: `+${ticketMetrics.yearlyGrowth}%`, type: 'increase' }}
                    icon={InboxIcon}
                    iconBackground="bg-gradient-to-r from-blue-500 to-blue-600"
                    description="All tickets submitted"
                  />

                  <EnhancedMetricCard
                    title="Open Tickets"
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
                    description="Time to complete tickets"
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

                {/* Priority and Status Distribution */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Tickets by Priority</h3>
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

                  <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Tickets by Status</h3>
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
              </>
            )}
          </div>
        )}

        {/* My Tickets Tab (Customer View) */}
        {selectedTab === 'my-tickets' && viewMode === 'customer' && (
          <div className="space-y-6">
            {/* Urgent Alerts */}
            {urgentTickets.length > 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <div className="flex items-center">
                  <ExclamationTriangleIcon className="h-5 w-5 text-orange-600 mr-2" />
                  <h3 className="text-lg font-medium text-orange-800">Urgent Tickets</h3>
                </div>
                <p className="mt-1 text-sm text-orange-700">
                  You have {urgentTickets.length} urgent ticket{urgentTickets.length !== 1 ? 's' : ''} that need immediate attention.
                </p>
              </div>
            )}

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <div className="relative">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search my tickets..."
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
                </div>
                <span className="text-sm text-gray-500">
                  {myTickets.length} ticket{myTickets.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>

            {/* My Tickets List */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="divide-y divide-gray-200">
                {myTickets.map((ticket) => {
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
                            {ticket.customerAction?.required && (
                              <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full animate-pulse">
                                <BellIcon className="h-3 w-3 mr-1" />
                                Action Required
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 mb-3 line-clamp-2">
                            {ticket.description}
                          </p>
                          
                          {/* Customer Action Description */}
                          {ticket.customerAction?.required && (
                            <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-md">
                              <h4 className="text-sm font-medium text-red-800">Action Required</h4>
                              <p className="text-sm text-red-700">{ticket.customerAction.description}</p>
                            </div>
                          )}
                          
                          <div className="flex items-center space-x-6 text-sm text-gray-500">
                            <div className="flex items-center">
                              <CalendarDaysIcon className="h-4 w-4 mr-1" />
                              <span>Created {formatDate(ticket.requestDate)}</span>
                            </div>
                            {ticket.assignee && (
                              <div className="flex items-center">
                                <UserIcon className="h-4 w-4 mr-1" />
                                <span>Assigned to {ticket.assignee}</span>
                              </div>
                            )}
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
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-2 ml-4">
                          <div className="flex items-center space-x-2">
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
                          </div>
                          {ticket.customerAction?.required && (
                            <button
                              onClick={() => handleCustomerAction(ticket.id, ticket.customerAction?.type || '')}
                              className="bg-blue-600 text-white px-4 py-2 text-sm rounded-md hover:bg-blue-700 font-medium"
                            >
                              {ticket.customerAction.type === 'approval' ? 'Review & Approve' :
                               ticket.customerAction.type === 'feedback' ? 'Provide Feedback' :
                               ticket.customerAction.type === 'testing' ? 'Test & Confirm' : 'Take Action'}
                            </button>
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

        {/* All Tickets Tab (Admin View) */}
        {selectedTab === 'all-tickets' && viewMode === 'admin' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <div className="relative">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search tickets..."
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
                    {filteredTickets.length} of {mockTickets.length} tickets
                  </span>
                </div>
              </div>
            </div>

            {/* Admin Tickets List - Original Content */}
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

        {/* Create Tab */}
        {selectedTab === 'create' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Create New Ticket</h3>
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
