'use client'

import React, { useState } from 'react'

// Custom SVG Icons
const SparklesIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
)

const PlusIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
)

const LightBulbIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014.846 17H9.154a3.374 3.374 0 00-1.319-.844l-.548-.547z" />
  </svg>
)

const CalendarIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
)

const ClockIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

const SimpleAITest = () => {
  const [activeTab, setActiveTab] = useState<'generator' | 'ideas' | 'calendar' | 'samples'>('generator')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState('')
  const [generatedIdeas, setGeneratedIdeas] = useState<string[]>([])
  const [contentType, setContentType] = useState('social-post')
  const [platform, setPlatform] = useState('instagram')
  const [topic, setTopic] = useState('')

  // Sample content for demonstration
  const samplePosts = [
    {
      id: 1,
      title: "AI Marketing Revolution 2025",
      content: "The AI marketing revolution is here! 🤖✨ Companies using AI-powered personalization are seeing 40% higher conversion rates. From predictive analytics to automated content creation, AI is transforming how we connect with customers. What AI tool has changed your marketing game? Share below! 👇",
      platform: "LinkedIn",
      type: "trending",
      engagement: 9.2,
      time: "Today, 2:15 PM"
    },
    {
      id: 2,
      title: "Content Marketing ROI Guide",
      content: "📊 Measuring Content Marketing ROI: The Ultimate Guide\\n\\n✅ Track these 5 key metrics:\\n1. Lead Generation Rate (+35% industry average)\\n2. Customer Acquisition Cost (Target: <$50)\\n3. Content Engagement Score (Aim for 8%+ rate)\\n4. Brand Awareness Lift (Survey quarterly)\\n5. Revenue Attribution (Direct + Influenced)\\n\\nPro tip: Use UTM codes for accurate tracking! 🎯",
      platform: "Email",
      type: "educational",
      engagement: 8.8,
      time: "Tomorrow, 9:30 AM"
    },
    {
      id: 3,
      title: "Q1 2025 Marketing Trends",
      content: "🎯 Q1 2025 Marketing Trends That Will Dominate:\\n\\n🔥 Interactive Content (polls, quizzes, AR filters)\\n🔥 Voice Search Optimization\\n🔥 Micro-Influencer Partnerships\\n🔥 Sustainability Messaging\\n🔥 AI-Powered Personalization\\n\\nWhich trend are you most excited to implement? Let us know! 💬",
      platform: "Instagram",
      type: "seasonal",
      engagement: 8.5,
      time: "Monday, 11:00 AM"
    }
  ]

  // Calendar content
  const calendarItems = [
    {
      id: 1,
      title: "Instagram Story - Product Launch",
      date: "2025-09-18",
      time: "14:00",
      status: "scheduled",
      platform: "Instagram",
      type: "Story",
      description: "Exciting news! Our new product line is here 🎉"
    },
    {
      id: 2,
      title: "LinkedIn Post - Industry Insights",
      date: "2025-09-19",
      time: "09:30",
      status: "draft",
      platform: "LinkedIn",
      type: "Post",
      description: "Share latest industry trends and insights"
    },
    {
      id: 3,
      title: "Email Newsletter - Weekly Tips",
      date: "2025-09-20",
      time: "16:00",
      status: "ready",
      platform: "Email",
      type: "Newsletter",
      description: "Weekly marketing tips and best practices"
    },
    {
      id: 4,
      title: "Facebook Campaign - Customer Stories",
      date: "2025-09-21",
      time: "11:00",
      status: "scheduled",
      platform: "Facebook",
      type: "Campaign",
      description: "Showcase customer success stories"
    }
  ]

  const generateContent = () => {
    console.log('Generate Content button clicked!')
    setIsGenerating(true)
    
    setTimeout(() => {
      const templates = {
        'social-post': {
          instagram: `🚀 ${topic || 'Transform your business'} with these proven strategies!

📈 Here's what industry leaders are doing:
• Data-driven decision making
• Customer-centric approach  
• Innovative marketing automation
• Strategic content planning

💡 Ready to level up your ${contentType} game?

#MarketingStrategy #BusinessGrowth #Innovation`,
          facebook: `📢 ${topic || 'Marketing'} breakthrough alert! 

The secret strategy that's driving 300% more engagement:

✅ Authentic storytelling
✅ Value-first content
✅ Community building
✅ Consistent messaging

Stop broadcasting, start connecting! 

What's your biggest ${topic || 'marketing'} challenge? Let's solve it together! 💪`,
          linkedin: `🎯 Professional insight: After analyzing successful ${topic || 'marketing'} campaigns, here's what separates top performers:

They focus on VALUE before SALE.

→ Educational content that solves real problems
→ Industry insights that inform decisions  
→ Case studies that demonstrate results
→ Thought leadership that builds trust

Your expertise is your competitive advantage. Share it generously.

What valuable insight can you share today?`
        },
        'email': `Subject: ${topic || 'Marketing'} breakthrough: 250% ROI increase

Hi there,

Hope you're having a great week! I wanted to share a ${topic || 'marketing'} strategy that's been generating incredible results.

Three companies just reported:
✅ 250% increase in ROI
✅ 40% more qualified leads  
✅ 60% better customer retention

The secret? Personalized customer journey mapping.

Want to know how they did it? Hit reply and I'll share the complete playbook.

Best regards,
[Your Name]`,
        'blog': `# The Ultimate Guide to ${topic || 'Marketing'} Success in 2025

${topic || 'Marketing'} is evolving faster than ever. Companies that adapt to these changes will thrive, while others will struggle to keep up.

## What's Changed?

The traditional approach of mass messaging is dead. Today's consumers expect:
- Personalized experiences
- Authentic brand stories
- Value-driven content
- Community connections

## The New Strategy Framework

### 1. Audience-First Approach
Start with deep customer research...

### 2. Content That Converts
Create valuable, actionable content...

### 3. Multi-Channel Integration
Ensure consistent messaging across...

## Conclusion

The future belongs to brands that put customers first.`,
        'ad-copy': `🔥 ${topic || 'Marketing'} Breakthrough: 300% More Results!

Stop struggling with outdated ${topic || 'marketing'} tactics.

Get the proven system that:
✅ Generates qualified leads on autopilot
✅ Increases conversion rates by 300%  
✅ Saves 20+ hours per week

🎁 LIMITED TIME: Free strategy session

[CLAIM YOUR SPOT]

⚡ Only 48 hours left!`
      }

      let content = ''
      if (contentType === 'social-post') {
        content = templates[contentType][platform as keyof typeof templates['social-post']] || templates[contentType].instagram
      } else {
        content = templates[contentType as keyof typeof templates] as string
      }

      setGeneratedContent(content)
      setIsGenerating(false)
      console.log('Content generated successfully!')
    }, 2000)
  }

  const generateIdeas = () => {
    console.log('Generate Ideas button clicked!')
    setIsGenerating(true)
    
    setTimeout(() => {
      const ideas = [
        `💡 ${topic || 'Marketing'} Myth Busting Series: Debunk common misconceptions`,
        `🎯 Weekly ${topic || 'Business'} Tool Spotlight: Review and compare solutions`,
        `📊 Data Deep Dive: ${topic || 'Industry'} trends and insights`,
        `🤝 Behind-the-Scenes: Day in the life of a ${topic || 'marketing'} professional`,
        `🔥 Interactive ${topic || 'Marketing'} Quiz: Test your knowledge`
      ]
      
      setGeneratedIdeas(ideas)
      setIsGenerating(false)
      console.log('Ideas generated successfully!')
    }, 1500)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <SparklesIcon />
        <h3 className="text-xl font-bold text-gray-900">AI Content Assistant</h3>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('generator')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'generator'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Content Generator
        </button>
        <button
          onClick={() => setActiveTab('ideas')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'ideas'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Idea Brainstorm
        </button>
        <button
          onClick={() => setActiveTab('samples')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'samples'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Content Samples
        </button>
        <button
          onClick={() => setActiveTab('calendar')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'calendar'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Content Calendar
        </button>
      </div>

      {/* Content Generator Tab */}
      {activeTab === 'generator' && (
        <div className="space-y-6">
          <p className="text-gray-600">Generate high-quality content using AI for any platform or purpose.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Content Type</label>
              <select 
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="social-post">Social Media Post</option>
                <option value="email">Email Campaign</option>
                <option value="blog">Blog Article</option>
                <option value="ad-copy">Ad Copy</option>
              </select>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
              <select 
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="instagram">Instagram</option>
                <option value="facebook">Facebook</option>
                <option value="linkedin">LinkedIn</option>
              </select>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Topic or Keywords</label>
            <textarea 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows={3}
              placeholder="Enter your topic, keywords, or brief description..."
            />
          </div>

          <button
            onClick={generateContent}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Generating Content...</span>
              </>
            ) : (
              <>
                <PlusIcon />
                <span>Generate Content</span>
              </>
            )}
          </button>

          {/* Generated Content Display */}
          {generatedContent && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">✨ Generated Content:</h4>
              <div className="bg-white p-4 rounded-md border">
                <pre className="whitespace-pre-wrap text-gray-700 text-sm font-normal">
                  {generatedContent}
                </pre>
              </div>
              <div className="mt-3 flex space-x-2">
                <button 
                  onClick={() => navigator.clipboard.writeText(generatedContent)}
                  className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                >
                  Copy to Clipboard
                </button>
                <button 
                  onClick={() => setGeneratedContent('')}
                  className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Ideas Tab */}
      {activeTab === 'ideas' && (
        <div className="space-y-6">
          <p className="text-gray-600">Get creative content ideas tailored to your brand and audience.</p>
          
          <div className="border border-gray-200 rounded-lg p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Topic Focus</label>
            <input 
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your topic or industry..."
            />
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            {generatedIdeas.length > 0 ? (
              generatedIdeas.map((idea, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 border border-green-200 rounded-lg bg-green-50 hover:border-green-300 transition-colors">
                  <LightBulbIcon />
                  <span className="text-gray-700">{idea}</span>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <LightBulbIcon />
                <p>Click "Generate New Ideas" to get creative content suggestions!</p>
              </div>
            )}
          </div>

          <button
            onClick={generateIdeas}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:from-green-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Generating Ideas...</span>
              </>
            ) : (
              <>
                <SparklesIcon />
                <span>Generate New Ideas</span>
              </>
            )}
          </button>

          {generatedIdeas.length > 0 && (
            <button
              onClick={() => setGeneratedIdeas([])}
              className="w-full bg-gray-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-600 transition-colors"
            >
              Clear Ideas
            </button>
          )}
        </div>
      )}

      {/* Content Samples Tab */}
      {activeTab === 'samples' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-gray-600">Explore professionally crafted content samples for inspiration.</p>
            <button className="flex items-center space-x-2 px-3 py-1.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm">
              <SparklesIcon />
              <span>Generate Similar</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {samplePosts.map((post) => (
              <div key={post.id} className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      post.type === 'trending' ? 'bg-red-100 text-red-800' :
                      post.type === 'educational' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {post.type}
                    </span>
                    <span className="text-xs text-gray-500">{post.platform}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span>{post.engagement}/10</span>
                    <ClockIcon />
                    <span>{post.time}</span>
                  </div>
                </div>
                
                <h4 className="font-medium text-gray-900 mb-2">{post.title}</h4>
                <p className="text-sm text-gray-600 mb-3 whitespace-pre-line">{post.content.replace(/\\n/g, '\n')}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => {
                        setTopic(post.title)
                        setPlatform(post.platform.toLowerCase())
                        setActiveTab('generator')
                      }}
                      className="text-xs text-blue-600 hover:text-blue-700"
                    >
                      Use as Template
                    </button>
                    <button 
                      onClick={() => navigator.clipboard.writeText(post.content.replace(/\\n/g, '\n'))}
                      className="text-xs text-gray-600 hover:text-gray-700"
                    >
                      Copy Content
                    </button>
                  </div>
                  <span className="text-xs text-gray-500">Sample #{post.id}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
            <div className="flex items-start space-x-2">
              <SparklesIcon />
              <div>
                <p className="text-sm font-medium text-purple-800">AI Content Strategy Tip</p>
                <p className="text-xs text-purple-700 mt-1">
                  These samples represent high-performing content patterns. Use them as inspiration and adapt the structure to your brand voice and audience.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content Calendar Tab */}
      {activeTab === 'calendar' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CalendarIcon />
              <h4 className="text-md font-semibold text-gray-900">Content Calendar</h4>
            </div>
            <button className="flex items-center space-x-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
              <PlusIcon />
              <span>Schedule Content</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 text-sm">📅</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Scheduled</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {calendarItems.filter(item => item.status === 'scheduled').length}
                  </p>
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
                  <p className="text-lg font-semibold text-gray-900">
                    {calendarItems.filter(item => item.status === 'draft').length}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 text-sm">✅</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-600">Ready</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {calendarItems.filter(item => item.status === 'ready').length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {calendarItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 text-sm font-medium">
                      {item.platform === 'Instagram' ? '📱' : 
                       item.platform === 'LinkedIn' ? '💼' : 
                       item.platform === 'Email' ? '📧' : '📘'}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                    <p className="text-xs text-gray-500">{item.date} at {item.time}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-gray-500">{item.platform}</span>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    item.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                    item.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {item.status}
                  </span>
                  <button className="text-xs text-blue-600 hover:text-blue-700">
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start space-x-2">
              <CalendarIcon />
              <div>
                <p className="text-sm font-medium text-blue-800">Smart Scheduling</p>
                <p className="text-xs text-blue-700 mt-1">
                  AI suggests optimal posting times based on your audience engagement patterns and platform algorithms. Schedule content in advance to maintain consistent presence.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SimpleAITest
