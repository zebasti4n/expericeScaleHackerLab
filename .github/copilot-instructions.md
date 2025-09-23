# AI-Powered Marketing Dashboard - Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
This is a comprehensive AI-powered marketing dashboard application built with Next.js, designed to help marketing teams manage their campaigns, analyze performance, and optimize content strategy. The project includes authentication, real-time analytics, AI-powered suggestions, and multi-platform content management.

### Core Technologies
- **Framework**: Next.js 15.5.3 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js with credentials provider
- **UI Components**: Headless UI and Heroicons
- **Data Visualization**: Chart.js with React Chart.js 2

## Development Guidelines

### Code Style and Architecture
- Use TypeScript for all components, utilities, and API routes
- Follow React functional component patterns with hooks
- Implement server components by default, use 'use client' only when necessary
- Use Tailwind CSS utility classes for styling
- Maintain consistent component structure and naming conventions

### Authentication and Security
- All dashboard routes require authentication
- Use NextAuth.js session management
- Implement proper route protection
- Handle loading and error states gracefully

### Marketing Dashboard Specific Guidelines

#### Component Organization
- **Layout Components**: Reusable dashboard layouts and navigation
- **Widget Components**: Individual metric cards and analytics widgets
- **Data Components**: Components that fetch and display marketing data
- **Chart Components**: Visualization components using Chart.js
- **Form Components**: Content creation and editing forms

#### Data Structure Patterns
- Create TypeScript interfaces for all marketing data types
- Implement proper typing for metrics, campaigns, and content
- Use consistent data fetching patterns
- Handle loading and error states for all data operations

#### UI/UX Best Practices
- Implement responsive design for all dashboard components
- Use consistent color schemes for different metric types
- Provide visual feedback for user actions
- Implement proper accessibility features
- Use loading states and skeleton screens

### Marketing Domain Knowledge

#### Key Performance Indicators (KPIs)
- **Revenue Metrics**: Total revenue, revenue per customer, customer lifetime value
- **Conversion Metrics**: Conversion rates, cost per acquisition, funnel performance
- **Engagement Metrics**: Click-through rates, engagement rates, time on site
- **Brand Metrics**: Brand awareness, sentiment analysis, share of voice

#### Content Management
- Multi-platform content scheduling (Instagram, Facebook, Twitter, LinkedIn, Email)
- Content status workflow (Draft → Review → Scheduled → Published)
- Content performance tracking and optimization
- AI-powered content suggestions and generation

#### Brand Monitoring
- Real-time social media mention tracking
- Sentiment analysis (positive, neutral, negative)
- Competitive analysis and benchmarking
- Influence scoring and response prioritization

#### AI Features
- Content topic recommendations based on trends
- Optimal posting time suggestions
- Performance prediction algorithms
- Automated content generation

### Component Development Standards

#### Dashboard Widgets
```typescript
interface DashboardWidget {
  title: string;
  metric: number | string;
  change?: {
    value: number;
    direction: 'up' | 'down';
    period: string;
  };
  icon?: React.ComponentType;
  color?: string;
}
```

#### Content Management
```typescript
interface ContentItem {
  id: string;
  title: string;
  content: string;
  platform: Platform;
  status: ContentStatus;
  scheduledDate?: Date;
  performance?: PerformanceMetrics;
}
```

#### Analytics Data
```typescript
interface AnalyticsMetric {
  name: string;
  value: number;
  change: number;
  trend: number[];
  period: 'day' | 'week' | 'month' | 'year';
}
```

### Design System

#### Color Palette
- **Primary**: Blue gradient (from-blue-500 to-purple-600)
- **Success**: Green tones for positive metrics
- **Warning**: Yellow/Orange for alerts and medium priority
- **Danger**: Red tones for negative trends and high priority alerts
- **Neutral**: Gray scale for secondary information

#### Typography
- **Headlines**: font-bold text-gray-900
- **Body**: text-gray-600 to text-gray-700
- **Captions**: text-sm text-gray-500
- **Metrics**: Large, bold numbers with appropriate color coding

#### Spacing and Layout
- Use consistent spacing with Tailwind's spacing scale
- Implement responsive grid layouts
- Maintain proper visual hierarchy
- Use cards and sections to group related information

### Performance Optimization

#### Next.js Best Practices
- Use Next.js Image component for optimized images
- Implement proper meta tags for SEO
- Use dynamic imports for heavy components
- Optimize bundle size with tree shaking

#### Data Fetching
- Use React Server Components for initial data loading
- Implement proper caching strategies
- Use skeleton loading states
- Handle offline scenarios gracefully

### Testing Considerations
- Test authentication flows thoroughly
- Verify responsive behavior across devices
- Test data visualization accuracy
- Validate form submissions and error handling
- Test API integrations and error scenarios

### Future Enhancement Areas
- Real-time data updates with WebSockets
- Advanced chart types and interactions
- Multi-tenant support for agencies
- Integration with popular marketing tools (Google Analytics, Facebook Ads, etc.)
- Mobile application development
- Advanced AI features and machine learning integration

## Code Quality Standards
- Follow ESLint configuration
- Use meaningful component and variable names
- Write comprehensive TypeScript types
- Implement proper error boundaries
- Add loading states for all async operations
- Maintain consistent file and folder structure
