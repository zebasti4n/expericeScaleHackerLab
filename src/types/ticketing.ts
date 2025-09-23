// Ticketing System Types and Interfaces

export interface CustomerAction {
  required: boolean
  type: 'approval' | 'feedback' | 'testing' | 'review' | 'information'
  description: string
  dueDate?: Date
  completedDate?: Date
}

export interface Ticket {
  id: string
  title: string
  description: string
  type: TicketType
  priority: TicketPriority
  status: TicketStatus
  assignee?: string
  requester: string
  requestDate: Date
  dueDate?: Date
  completedDate?: Date
  lastUpdated: Date
  tags: string[]
  attachments?: TicketAttachment[]
  comments: TicketComment[]
  estimatedHours?: number
  actualHours?: number
  businessImpact: BusinessImpact
  category: TicketCategory
  resolution?: string
  satisfactionRating?: number
  customerAction?: CustomerAction
}

export interface TicketComment {
  id: string
  author: string
  content: string
  timestamp: Date
  isInternal: boolean
  attachments?: TicketAttachment[]
}

export interface TicketAttachment {
  id: string
  filename: string
  url: string
  size: number
  uploadedBy: string
  uploadedAt: Date
  type: string
}

export type TicketType = 
  | 'new-campaign'
  | 'content-creation'
  | 'web-update'
  | 'design-request'
  | 'bug-report'
  | 'feature-request'
  | 'consultation'
  | 'analytics-report'
  | 'social-media'
  | 'email-marketing'
  | 'seo-optimization'
  | 'paid-advertising'
  | 'branding'
  | 'training'
  | 'technical-support'
  | 'other'

export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent' | 'critical'

export type TicketStatus = 
  | 'open'
  | 'in-progress'
  | 'pending-client'
  | 'pending-review'
  | 'pending-approval'
  | 'testing'
  | 'completed'
  | 'closed'
  | 'cancelled'
  | 'on-hold'

export type BusinessImpact = 'low' | 'medium' | 'high' | 'critical'

export type TicketCategory = 
  | 'marketing'
  | 'creative'
  | 'technical'
  | 'strategy'
  | 'content'
  | 'analytics'
  | 'operations'
  | 'training'

// Ticketing System Configuration
export const TICKET_TYPES = [
  { value: 'new-campaign', label: 'New Campaign', icon: '🚀', description: 'Request for new marketing campaign' },
  { value: 'content-creation', label: 'Content Creation', icon: '✍️', description: 'Blog posts, social content, copy' },
  { value: 'web-update', label: 'Website Update', icon: '🌐', description: 'Website changes and improvements' },
  { value: 'design-request', label: 'Design Request', icon: '🎨', description: 'Graphics, logos, marketing materials' },
  { value: 'bug-report', label: 'Bug Report', icon: '🐛', description: 'Technical issues and bugs' },
  { value: 'feature-request', label: 'Feature Request', icon: '⭐', description: 'New feature or functionality' },
  { value: 'consultation', label: 'Consultation', icon: '💬', description: 'Strategy consultation and advice' },
  { value: 'analytics-report', label: 'Analytics Report', icon: '📊', description: 'Performance and analytics reports' },
  { value: 'social-media', label: 'Social Media', icon: '📱', description: 'Social media management and content' },
  { value: 'email-marketing', label: 'Email Marketing', icon: '📧', description: 'Email campaigns and automation' },
  { value: 'seo-optimization', label: 'SEO Optimization', icon: '🔍', description: 'Search engine optimization' },
  { value: 'paid-advertising', label: 'Paid Advertising', icon: '💰', description: 'Google Ads, Facebook Ads, etc.' },
  { value: 'branding', label: 'Branding', icon: '🏷️', description: 'Brand strategy and identity' },
  { value: 'training', label: 'Training', icon: '🎓', description: 'Training and education requests' },
  { value: 'technical-support', label: 'Technical Support', icon: '🔧', description: 'Technical assistance and support' },
  { value: 'other', label: 'Other', icon: '📝', description: 'Other requests not listed above' }
] as const

export const TICKET_PRIORITIES = [
  { value: 'low', label: 'Low', color: 'text-gray-600 bg-gray-100', description: 'Can wait, no rush' },
  { value: 'medium', label: 'Medium', color: 'text-blue-600 bg-blue-100', description: 'Normal priority' },
  { value: 'high', label: 'High', color: 'text-orange-600 bg-orange-100', description: 'Important, should be addressed soon' },
  { value: 'urgent', label: 'Urgent', color: 'text-red-600 bg-red-100', description: 'Needs immediate attention' },
  { value: 'critical', label: 'Critical', color: 'text-red-800 bg-red-200', description: 'Business critical, emergency' }
] as const

export const TICKET_STATUSES = [
  { value: 'open', label: 'Open', color: 'text-blue-600 bg-blue-100', description: 'New ticket, not yet assigned' },
  { value: 'in-progress', label: 'In Progress', color: 'text-yellow-600 bg-yellow-100', description: 'Work is underway' },
  { value: 'pending-client', label: 'Pending Client', color: 'text-purple-600 bg-purple-100', description: 'Waiting for client response' },
  { value: 'pending-review', label: 'Pending Review', color: 'text-indigo-600 bg-indigo-100', description: 'Ready for review' },
  { value: 'pending-approval', label: 'Pending Approval', color: 'text-pink-600 bg-pink-100', description: 'Waiting for approval' },
  { value: 'testing', label: 'Testing', color: 'text-cyan-600 bg-cyan-100', description: 'In testing phase' },
  { value: 'completed', label: 'Completed', color: 'text-green-600 bg-green-100', description: 'Work completed successfully' },
  { value: 'closed', label: 'Closed', color: 'text-gray-600 bg-gray-100', description: 'Ticket closed and resolved' },
  { value: 'cancelled', label: 'Cancelled', color: 'text-red-600 bg-red-100', description: 'Request cancelled' },
  { value: 'on-hold', label: 'On Hold', color: 'text-orange-600 bg-orange-100', description: 'Temporarily paused' }
] as const

export const BUSINESS_IMPACTS = [
  { value: 'low', label: 'Low Impact', color: 'text-gray-600 bg-gray-100', description: 'Minimal business effect' },
  { value: 'medium', label: 'Medium Impact', color: 'text-blue-600 bg-blue-100', description: 'Moderate business effect' },
  { value: 'high', label: 'High Impact', color: 'text-orange-600 bg-orange-100', description: 'Significant business effect' },
  { value: 'critical', label: 'Critical Impact', color: 'text-red-600 bg-red-100', description: 'Business critical impact' }
] as const

export const TICKET_CATEGORIES = [
  { value: 'marketing', label: 'Marketing', icon: '📈', description: 'Marketing campaigns and initiatives' },
  { value: 'creative', label: 'Creative', icon: '🎨', description: 'Design and creative work' },
  { value: 'technical', label: 'Technical', icon: '💻', description: 'Technical development and support' },
  { value: 'strategy', label: 'Strategy', icon: '🎯', description: 'Strategic planning and consultation' },
  { value: 'content', label: 'Content', icon: '📝', description: 'Content creation and management' },
  { value: 'analytics', label: 'Analytics', icon: '📊', description: 'Data analysis and reporting' },
  { value: 'operations', label: 'Operations', icon: '⚙️', description: 'Operational tasks and processes' },
  { value: 'training', label: 'Training', icon: '🎓', description: 'Training and education' }
] as const

// SLA and Performance Metrics
export interface SLAConfig {
  priority: TicketPriority
  responseTime: number // hours
  resolutionTime: number // hours
}

export const DEFAULT_SLA: Record<TicketPriority, SLAConfig> = {
  critical: { priority: 'critical', responseTime: 1, resolutionTime: 4 },
  urgent: { priority: 'urgent', responseTime: 2, resolutionTime: 8 },
  high: { priority: 'high', responseTime: 4, resolutionTime: 24 },
  medium: { priority: 'medium', responseTime: 8, resolutionTime: 72 },
  low: { priority: 'low', responseTime: 24, resolutionTime: 168 }
}

// Ticketing Analytics
export interface TicketMetrics {
  totalTickets: number
  openTickets: number
  inProgressTickets: number
  completedTickets: number
  avgResolutionTime: number
  avgResponseTime: number
  satisfactionRating: number
  slaCompliance: number
  ticketsByPriority: Record<TicketPriority, number>
  ticketsByType: Record<TicketType, number>
  ticketsByStatus: Record<TicketStatus, number>
  monthlyGrowth: number
  yearlyGrowth: number
}

// Form Validation
export interface TicketFormData {
  title: string
  description: string
  type: TicketType
  priority: TicketPriority
  category: TicketCategory
  businessImpact: BusinessImpact
  dueDate?: Date
  estimatedHours?: number
  tags: string[]
  attachments?: File[]
}

export interface TicketFormErrors {
  title?: string
  description?: string
  type?: string
  priority?: string
  category?: string
  businessImpact?: string
  dueDate?: string
  estimatedHours?: string
}
