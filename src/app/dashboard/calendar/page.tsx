'use client'

import { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import { CalendarIcon, ClockIcon, PlusIcon } from '@heroicons/react/24/outline'

const contentItems = [
  {
    id: 1,
    title: 'Instagram Story - Product Launch',
    type: 'Instagram Story',
    date: '2025-09-16',
    time: '14:00',
    status: 'scheduled',
    platform: 'instagram',
    content: 'Exciting news! Our new product line is here 🎉',
    engagement: { likes: 245, comments: 23, shares: 12 }
  },
  {
    id: 2,
    title: 'Facebook Post - Customer Testimonial',
    type: 'Facebook Post',
    date: '2025-09-16',
    time: '16:30',
    status: 'draft',
    platform: 'facebook',
    content: 'Amazing feedback from our customers! See what they say...',
    engagement: { likes: 0, comments: 0, shares: 0 }
  },
  {
    id: 3,
    title: 'LinkedIn Article - Industry Insights',
    type: 'LinkedIn Article',
    date: '2025-09-17',
    time: '09:00',
    status: 'review',
    platform: 'linkedin',
    content: 'The future of marketing: Trends to watch in 2025',
    engagement: { likes: 0, comments: 0, shares: 0 }
  },
  {
    id: 4,
    title: 'Twitter Thread - Tips & Tricks',
    type: 'Twitter Thread',
    date: '2025-09-17',
    time: '11:15',
    status: 'scheduled',
    platform: 'twitter',
    content: '🧵 Thread: 5 marketing tips that actually work...',
    engagement: { likes: 0, comments: 0, shares: 0 }
  },
  {
    id: 5,
    title: 'Email Newsletter - Weekly Update',
    type: 'Email Newsletter',
    date: '2025-09-18',
    time: '08:00',
    status: 'draft',
    platform: 'email',
    content: 'Your weekly dose of marketing insights and updates',
    engagement: { opens: 0, clicks: 0, bounces: 0 }
  },
]

const platformColors = {
  instagram: 'bg-pink-100 text-pink-800 border-pink-200',
  facebook: 'bg-blue-100 text-blue-800 border-blue-200',
  linkedin: 'bg-blue-100 text-blue-800 border-blue-200',
  twitter: 'bg-sky-100 text-sky-800 border-sky-200',
  email: 'bg-green-100 text-green-800 border-green-200',
}

const statusColors = {
  scheduled: 'bg-green-100 text-green-800',
  draft: 'bg-yellow-100 text-yellow-800',
  review: 'bg-purple-100 text-purple-800',
  published: 'bg-blue-100 text-blue-800',
}

export default function ContentCalendarPage() {
  const [selectedDate, setSelectedDate] = useState('2025-09-16')
  const [viewMode, setViewMode] = useState('list') // 'list' or 'calendar'

  const filteredContent = contentItems.filter(item => 
    viewMode === 'calendar' || item.date === selectedDate
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <CalendarIcon className="h-7 w-7 mr-2 text-blue-600" />
              Content Calendar
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage and schedule your content across all platforms
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <div className="flex rounded-md shadow-sm">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 text-sm font-medium rounded-l-md border ${
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                List View
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-2 text-sm font-medium rounded-r-md border-t border-r border-b ${
                  viewMode === 'calendar'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }`}
              >
                Calendar View
              </button>
            </div>
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
              <PlusIcon className="h-4 w-4 mr-2" />
              Create Content
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-sm">📅</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Scheduled</p>
                <p className="text-lg font-semibold text-gray-900">12</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <span className="text-yellow-600 text-sm">📝</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Drafts</p>
                <p className="text-lg font-semibold text-gray-900">8</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 text-sm">👀</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">In Review</p>
                <p className="text-lg font-semibold text-gray-900">3</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-sm">🚀</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600">Published</p>
                <p className="text-lg font-semibold text-gray-900">45</p>
              </div>
            </div>
          </div>
        </div>

        {/* Date Filter for List View */}
        {viewMode === 'list' && (
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-gray-700">Filter by date:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-500">
                {filteredContent.length} items for this date
              </span>
            </div>
          </div>
        )}

        {/* Content List */}
        <div className="bg-white shadow-sm rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">
              {viewMode === 'list' ? `Content for ${selectedDate}` : 'All Upcoming Content'}
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {filteredContent.length === 0 ? (
              <div className="px-6 py-8 text-center">
                <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No content scheduled</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Get started by creating your first content piece.
                </p>
                <div className="mt-6">
                  <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Create Content
                  </button>
                </div>
              </div>
            ) : (
              filteredContent.map((item) => (
                <div key={item.id} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <div className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${platformColors[item.platform as keyof typeof platformColors]}`}>
                            {item.platform.charAt(0).toUpperCase() + item.platform.slice(1)}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-medium text-gray-900">{item.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{item.content}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          {item.date}
                        </div>
                        <div className="flex items-center">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          {item.time}
                        </div>
                        <div className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusColors[item.status as keyof typeof statusColors]}`}>
                          {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      {item.status === 'scheduled' && item.engagement && (
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Expected Engagement</p>
                          <p className="text-xs text-gray-500">
                            {item.engagement.likes} likes • {item.engagement.comments} comments
                          </p>
                        </div>
                      )}
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Edit
                        </button>
                        <button className="text-gray-400 hover:text-gray-600 text-sm font-medium">
                          ⋯
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Calendar View Placeholder */}
        {viewMode === 'calendar' && (
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="text-center">
              <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Calendar View</h3>
              <p className="mt-1 text-sm text-gray-500">
                Interactive calendar view coming soon. For now, use the list view to manage your content.
              </p>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
