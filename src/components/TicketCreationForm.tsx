'use client'

import { useState } from 'react'
import { 
  TicketFormData, 
  TicketFormErrors, 
  TICKET_TYPES, 
  TICKET_PRIORITIES, 
  TICKET_CATEGORIES,
  BUSINESS_IMPACTS,
  TicketType,
  TicketPriority,
  TicketCategory,
  BusinessImpact
} from '@/types/ticketing'
import {
  PaperClipIcon,
  CalendarDaysIcon,
  ClockIcon,
  TagIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'

interface TicketCreationFormProps {
  onSubmit: (data: TicketFormData) => void
  onCancel: () => void
  isSubmitting?: boolean
}

export default function TicketCreationForm({ onSubmit, onCancel, isSubmitting = false }: TicketCreationFormProps) {
  const [formData, setFormData] = useState<TicketFormData>({
    title: '',
    description: '',
    type: 'other',
    priority: 'medium',
    category: 'marketing',
    businessImpact: 'medium',
    tags: [],
    attachments: []
  })

  const [errors, setErrors] = useState<TicketFormErrors>({})
  const [newTag, setNewTag] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: TicketFormErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (formData.title.length < 10) {
      newErrors.title = 'Title must be at least 10 characters'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description must be at least 20 characters'
    }

    if (formData.dueDate && formData.dueDate < new Date()) {
      newErrors.dueDate = 'Due date cannot be in the past'
    }

    if (formData.estimatedHours && (formData.estimatedHours < 0.5 || formData.estimatedHours > 1000)) {
      newErrors.estimatedHours = 'Estimated hours must be between 0.5 and 1000'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSubmit(formData)
      setShowSuccess(true)
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          title: '',
          description: '',
          type: 'other',
          priority: 'medium',
          category: 'marketing',
          businessImpact: 'medium',
          tags: [],
          attachments: []
        })
        setShowSuccess(false)
      }, 2000)
    }
  }

  const handleInputChange = (field: keyof TicketFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Clear error when user starts typing
    if (field in errors && errors[field as keyof TicketFormErrors]) {
      setErrors(prev => ({ ...prev, [field as keyof TicketFormErrors]: undefined }))
    }
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim().toLowerCase())) {
      handleInputChange('tags', [...formData.tags, newTag.trim().toLowerCase()])
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    handleInputChange('tags', formData.tags.filter(tag => tag !== tagToRemove))
  }

  const handleFileUpload = (files: FileList | null) => {
    if (files) {
      const fileArray = Array.from(files)
      handleInputChange('attachments', [...(formData.attachments || []), ...fileArray])
    }
  }

  const removeAttachment = (index: number) => {
    const newAttachments = [...(formData.attachments || [])]
    newAttachments.splice(index, 1)
    handleInputChange('attachments', newAttachments)
  }

  const getTypeConfig = (type: TicketType) => {
    return TICKET_TYPES.find(t => t.value === type)
  }

  const getPriorityConfig = (priority: TicketPriority) => {
    return TICKET_PRIORITIES.find(p => p.value === priority)
  }

  const getCategoryConfig = (category: TicketCategory) => {
    return TICKET_CATEGORIES.find(c => c.value === category)
  }

  const getBusinessImpactConfig = (impact: BusinessImpact) => {
    return BUSINESS_IMPACTS.find(i => i.value === impact)
  }

  if (showSuccess) {
    return (
      <div className="text-center py-12">
        <CheckCircleIcon className="mx-auto h-16 w-16 text-green-500" />
        <h3 className="mt-4 text-lg font-medium text-gray-900">Request Submitted Successfully!</h3>
        <p className="mt-2 text-sm text-gray-600">
          Your request has been submitted and will be reviewed by our team. You'll receive updates via email.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          Request Title *
        </label>
        <input
          type="text"
          id="title"
          value={formData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          placeholder="e.g., Create social media campaign for product launch"
          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 ${
            errors.title ? 'border-red-300' : 'border-gray-300'
          }`}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600 flex items-center">
            <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
            {errors.title}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Detailed Description *
        </label>
        <textarea
          id="description"
          rows={4}
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Please provide a detailed description of your request, including specific requirements, goals, and any relevant context..."
          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 ${
            errors.description ? 'border-red-300' : 'border-gray-300'
          }`}
        />
        <p className="mt-1 text-xs text-gray-500">
          {formData.description.length} characters (minimum 20 required)
        </p>
        {errors.description && (
          <p className="mt-1 text-sm text-red-600 flex items-center">
            <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
            {errors.description}
          </p>
        )}
      </div>

      {/* Request Type and Category Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Request Type */}
        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Request Type *
          </label>
          <select
            id="type"
            value={formData.type}
            onChange={(e) => handleInputChange('type', e.target.value as TicketType)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          >
            {TICKET_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.icon} {type.label}
              </option>
            ))}
          </select>
          {getTypeConfig(formData.type) && (
            <p className="mt-1 text-xs text-gray-500">
              {getTypeConfig(formData.type)?.description}
            </p>
          )}
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category *
          </label>
          <select
            id="category"
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value as TicketCategory)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          >
            {TICKET_CATEGORIES.map((category) => (
              <option key={category.value} value={category.value}>
                {category.icon} {category.label}
              </option>
            ))}
          </select>
          {getCategoryConfig(formData.category) && (
            <p className="mt-1 text-xs text-gray-500">
              {getCategoryConfig(formData.category)?.description}
            </p>
          )}
        </div>
      </div>

      {/* Priority and Business Impact Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Priority */}
        <div>
          <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-2">
            Priority *
          </label>
          <select
            id="priority"
            value={formData.priority}
            onChange={(e) => handleInputChange('priority', e.target.value as TicketPriority)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          >
            {TICKET_PRIORITIES.map((priority) => (
              <option key={priority.value} value={priority.value}>
                {priority.label}
              </option>
            ))}
          </select>
          {getPriorityConfig(formData.priority) && (
            <p className="mt-1 text-xs text-gray-500">
              {getPriorityConfig(formData.priority)?.description}
            </p>
          )}
        </div>

        {/* Business Impact */}
        <div>
          <label htmlFor="businessImpact" className="block text-sm font-medium text-gray-700 mb-2">
            Business Impact *
          </label>
          <select
            id="businessImpact"
            value={formData.businessImpact}
            onChange={(e) => handleInputChange('businessImpact', e.target.value as BusinessImpact)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          >
            {BUSINESS_IMPACTS.map((impact) => (
              <option key={impact.value} value={impact.value}>
                {impact.label}
              </option>
            ))}
          </select>
          {getBusinessImpactConfig(formData.businessImpact) && (
            <p className="mt-1 text-xs text-gray-500">
              {getBusinessImpactConfig(formData.businessImpact)?.description}
            </p>
          )}
        </div>
      </div>

      {/* Due Date and Estimated Hours Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Due Date */}
        <div>
          <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-2">
            Preferred Due Date
          </label>
          <div className="relative">
            <input
              type="date"
              id="dueDate"
              value={formData.dueDate ? formData.dueDate.toISOString().split('T')[0] : ''}
              onChange={(e) => handleInputChange('dueDate', e.target.value ? new Date(e.target.value) : undefined)}
              min={new Date().toISOString().split('T')[0]}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 ${
                errors.dueDate ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            <CalendarDaysIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
          {errors.dueDate && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
              {errors.dueDate}
            </p>
          )}
        </div>

        {/* Estimated Hours */}
        <div>
          <label htmlFor="estimatedHours" className="block text-sm font-medium text-gray-700 mb-2">
            Estimated Hours (Optional)
          </label>
          <div className="relative">
            <input
              type="number"
              id="estimatedHours"
              value={formData.estimatedHours || ''}
              onChange={(e) => handleInputChange('estimatedHours', e.target.value ? parseFloat(e.target.value) : undefined)}
              placeholder="e.g., 8"
              min="0.5"
              max="1000"
              step="0.5"
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 ${
                errors.estimatedHours ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            <ClockIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
          {errors.estimatedHours && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
              {errors.estimatedHours}
            </p>
          )}
        </div>
      </div>

      {/* Tags */}
      <div>
        <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
          Tags (Optional)
        </label>
        <div className="flex space-x-2 mb-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder="Add a tag (e.g., urgent, social-media, Q1)"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            />
            <TagIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
          <button
            type="button"
            onClick={addTag}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
          >
            Add
          </button>
        </div>
        {formData.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {formData.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-1 text-blue-600 hover:text-blue-800"
                >
                  <XMarkIcon className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* File Attachments */}
      <div>
        <label htmlFor="attachments" className="block text-sm font-medium text-gray-700 mb-2">
          Attachments (Optional)
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
          <div className="text-center">
            <PaperClipIcon className="mx-auto h-8 w-8 text-gray-400" />
            <div className="mt-2">
              <label htmlFor="file-upload" className="cursor-pointer">
                <span className="text-sm font-medium text-blue-600 hover:text-blue-500">
                  Upload files
                </span>
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => handleFileUpload(e.target.files)}
                  accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.txt,.zip"
                />
              </label>
              <span className="text-sm text-gray-500"> or drag and drop</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              PNG, JPG, PDF, DOC up to 10MB each
            </p>
          </div>
        </div>
        {formData.attachments && formData.attachments.length > 0 && (
          <div className="mt-3 space-y-2">
            {formData.attachments.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex items-center space-x-2">
                  <PaperClipIcon className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-900">{file.name}</span>
                  <span className="text-xs text-gray-500">
                    ({(file.size / 1024 / 1024).toFixed(2)} MB)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeAttachment(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Help Text */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <div className="flex">
          <InformationCircleIcon className="h-5 w-5 text-blue-400 mr-2 mt-0.5" />
          <div className="text-sm">
            <h4 className="font-medium text-blue-800">Tips for better request handling:</h4>
            <ul className="mt-2 list-disc list-inside text-blue-700 space-y-1">
              <li>Be specific about your requirements and goals</li>
              <li>Include relevant deadlines and constraints</li>
              <li>Attach reference materials or examples when helpful</li>
              <li>Mention any dependencies or related requests</li>
              <li>Specify your target audience if applicable</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-blue-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </button>
      </div>
    </form>
  )
}
