// Marketing Analytics Chart Data Generator
// Best practices: Use realistic data patterns, consistent color schemes, and meaningful metrics

export const chartColors = {
  primary: '#3B82F6',
  secondary: '#8B5CF6',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#06B6D4',
  light: '#F3F4F6',
  dark: '#1F2937'
}

export const gradientColors = {
  blue: 'rgba(59, 130, 246, 0.1)',
  purple: 'rgba(139, 92, 246, 0.1)',
  green: 'rgba(16, 185, 129, 0.1)',
  orange: 'rgba(245, 158, 11, 0.1)',
  red: 'rgba(239, 68, 68, 0.1)',
  cyan: 'rgba(6, 182, 212, 0.1)'
}

// Traffic Trends - Last 30 Days
export const trafficTrendsData = {
  labels: [
    'Jan 1', 'Jan 3', 'Jan 5', 'Jan 7', 'Jan 9', 'Jan 11', 'Jan 13', 'Jan 15',
    'Jan 17', 'Jan 19', 'Jan 21', 'Jan 23', 'Jan 25', 'Jan 27', 'Jan 29', 'Jan 31'
  ],
  datasets: [
    {
      label: 'Page Views',
      data: [45000, 52000, 48000, 61000, 55000, 67000, 63000, 72000, 68000, 81000, 76000, 88000, 84000, 92000, 89000, 95000],
      borderColor: chartColors.primary,
      backgroundColor: gradientColors.blue,
      fill: true,
      tension: 0.4
    },
    {
      label: 'Unique Visitors',
      data: [28000, 32000, 29000, 38000, 34000, 41000, 39000, 44000, 42000, 49000, 47000, 53000, 51000, 56000, 54000, 58000],
      borderColor: chartColors.secondary,
      backgroundColor: gradientColors.purple,
      fill: true,
      tension: 0.4
    }
  ]
}

// Conversion Funnel Data
export const conversionFunnelData = {
  labels: ['Landing Page', 'Product View', 'Add to Cart', 'Checkout', 'Purchase'],
  datasets: [
    {
      label: 'Users',
      data: [100000, 45000, 18000, 12000, 8500],
      backgroundColor: [
        chartColors.primary,
        '#60A5FA',
        '#93C5FD',
        '#DBEAFE',
        chartColors.success
      ],
      borderColor: [
        chartColors.primary,
        '#60A5FA',
        '#93C5FD',
        '#DBEAFE',
        chartColors.success
      ],
      borderWidth: 2,
      borderRadius: 4
    }
  ]
}

// Traffic Sources Distribution
export const trafficSourcesData = {
  labels: ['Organic Search', 'Direct', 'Social Media', 'Email Marketing', 'Paid Search', 'Referrals'],
  datasets: [
    {
      data: [125430, 89230, 45670, 32140, 18920, 12610],
      backgroundColor: [
        chartColors.primary,
        chartColors.secondary,
        chartColors.info,
        chartColors.success,
        chartColors.warning,
        chartColors.danger
      ],
      borderColor: [
        chartColors.primary,
        chartColors.secondary,
        chartColors.info,
        chartColors.success,
        chartColors.warning,
        chartColors.danger
      ],
      borderWidth: 2
    }
  ]
}

// Channel Performance (Revenue by Channel)
export const channelPerformanceData = {
  labels: ['Email', 'Social', 'Organic', 'Paid Ads', 'Direct', 'Referral'],
  datasets: [
    {
      label: 'Revenue ($)',
      data: [145000, 98000, 187000, 234000, 156000, 67000],
      backgroundColor: [
        chartColors.success,
        chartColors.info,
        chartColors.primary,
        chartColors.warning,
        chartColors.secondary,
        chartColors.danger
      ],
      borderColor: [
        chartColors.success,
        chartColors.info,
        chartColors.primary,
        chartColors.warning,
        chartColors.secondary,
        chartColors.danger
      ],
      borderWidth: 2,
      borderRadius: 6
    }
  ]
}

// User Engagement Over Time
export const engagementTrendsData = {
  labels: [
    'Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8',
    'Week 9', 'Week 10', 'Week 11', 'Week 12'
  ],
  datasets: [
    {
      label: 'Session Duration (minutes)',
      data: [4.2, 4.5, 4.8, 4.3, 4.9, 5.1, 4.7, 5.3, 5.0, 5.4, 5.2, 5.6],
      borderColor: chartColors.success,
      backgroundColor: gradientColors.green,
      fill: true,
      tension: 0.4
    },
    {
      label: 'Pages per Session',
      data: [2.8, 3.1, 3.2, 2.9, 3.4, 3.6, 3.3, 3.7, 3.5, 3.8, 3.6, 3.9],
      borderColor: chartColors.warning,
      backgroundColor: gradientColors.orange,
      fill: true,
      tension: 0.4
    }
  ]
}

// Device Usage Distribution
export const deviceUsageData = {
  labels: ['Desktop', 'Mobile', 'Tablet'],
  datasets: [
    {
      data: [156780, 234560, 45230],
      backgroundColor: [
        chartColors.primary,
        chartColors.secondary,
        chartColors.info
      ],
      borderColor: [
        chartColors.primary,
        chartColors.secondary,
        chartColors.info
      ],
      borderWidth: 2
    }
  ]
}

// Geographic Distribution (Top Countries)
export const geographicData = {
  labels: ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia', 'Japan', 'Brazil'],
  datasets: [
    {
      label: 'Visitors',
      data: [145000, 67000, 54000, 43000, 38000, 29000, 25000, 21000],
      backgroundColor: chartColors.primary,
      borderColor: chartColors.primary,
      borderWidth: 1,
      borderRadius: 4
    }
  ]
}

// Revenue Growth Trends
export const revenueGrowthData = {
  labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025', 'Q2 2025'],
  datasets: [
    {
      label: 'Revenue ($)',
      data: [234000, 298000, 345000, 423000, 456000, 512000],
      borderColor: chartColors.success,
      backgroundColor: gradientColors.green,
      fill: true,
      tension: 0.4
    },
    {
      label: 'Target ($)',
      data: [240000, 290000, 350000, 420000, 470000, 520000],
      borderColor: chartColors.warning,
      backgroundColor: gradientColors.orange,
      fill: false,
      borderDash: [5, 5],
      tension: 0.4
    }
  ]
}

// Social Media Performance
export const socialMediaData = {
  labels: ['Facebook', 'Instagram', 'Twitter', 'LinkedIn', 'TikTok', 'YouTube'],
  datasets: [
    {
      label: 'Engagement Rate (%)',
      data: [3.2, 5.8, 2.1, 4.5, 7.2, 4.1],
      backgroundColor: [
        '#1877F2', // Facebook Blue
        '#E4405F', // Instagram Pink
        '#1DA1F2', // Twitter Blue
        '#0A66C2', // LinkedIn Blue
        '#000000', // TikTok Black
        '#FF0000'  // YouTube Red
      ],
      borderColor: [
        '#1877F2',
        '#E4405F',
        '#1DA1F2',
        '#0A66C2',
        '#000000',
        '#FF0000'
      ],
      borderWidth: 2,
      borderRadius: 6
    }
  ]
}

// Customer Acquisition Cost (CAC) by Channel
export const cacByChannelData = {
  labels: ['Organic Search', 'Paid Search', 'Social Media', 'Email', 'Content Marketing', 'Referrals'],
  datasets: [
    {
      label: 'CAC ($)',
      data: [12, 45, 28, 8, 15, 22],
      backgroundColor: [
        chartColors.success,
        chartColors.danger,
        chartColors.warning,
        chartColors.primary,
        chartColors.info,
        chartColors.secondary
      ],
      borderColor: [
        chartColors.success,
        chartColors.danger,
        chartColors.warning,
        chartColors.primary,
        chartColors.info,
        chartColors.secondary
      ],
      borderWidth: 2,
      borderRadius: 4
    }
  ]
}
