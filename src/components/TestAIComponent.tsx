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

const ClockIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

const LightBulbIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014.846 17H9.154a3.374 3.374 0 00-1.319-.844l-.548-.547z" />
  </svg>
)

const TestAIComponent = () => {
  const [activeTab, setActiveTab] = useState<'suggestions' | 'generator' | 'ideas'>('suggestions')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<string>('')
  const [generatedIdeas, setGeneratedIdeas] = useState<string[]>([])
  const [contentType, setContentType] = useState('social-post')
  const [platform, setPlatform] = useState('instagram')
  const [topic, setTopic] = useState('')

  // Sample content suggestions
  const suggestions = [
    {
      id: 1,
      title: "Social Media Content Strategy",
      content: "Create engaging posts about latest industry trends and customer success stories.",
      platform: "Instagram",
      priority: "High",
      eta: "2 hours"
    },
    {
      id: 2,
      title: "Email Campaign Optimization",
      content: "Develop personalized email sequences based on customer behavior analytics.",
      platform: "Email",
      priority: "Medium",
      eta: "4 hours"
    },
    {
      id: 3,
      title: "Blog Content Ideas",
      content: "Write comprehensive guides about marketing automation best practices.",
      platform: "Website",
      priority: "High",
      eta: "6 hours"
    }
  ]

  const contentIdeas = [
    "Industry Trend Analysis: What's changing in digital marketing",
    "Customer Success Story: How we increased conversion by 150%",
    "Behind the Scenes: Day in the life of a marketing team",
    "Tool Review: Best marketing automation platforms",
    "Weekly Tips: 5 ways to improve your social media engagement"
  ]

  const handleGenerateContent = () => {
    console.log('Generate Content clicked!')
    setIsGenerating(true)
    
    setTimeout(() => {
      const contentTemplates = {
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
          twitter: `🧵 Thread: ${topic || 'Marketing'} game-changers for 2025:

1/ AI-powered personalization
2/ Community-driven content  
3/ Voice search optimization
4/ Sustainable brand messaging
5/ Immersive AR/VR experiences

Which trend will you prioritize? 🎯 #MarketingTrends`,
          linkedin: `🎯 Professional insight: After analyzing 10,000+ campaigns about ${topic || 'digital marketing'}, here's what separates top performers:

They focus on VALUE before SALE.

→ Educational content that solves real problems
→ Industry insights that inform decisions  
→ Case studies that demonstrate results
→ Thought leadership that builds trust

Your expertise is your competitive advantage. Share it generously.

What valuable insight can you share today?`,
          email: `Subject: ${topic || 'Marketing'} breakthrough: 250% ROI increase

Hi there,

Hope you're having a great week! I wanted to share a ${topic || 'marketing'} strategy that's been generating incredible results.

Three companies just reported:
✅ 250% increase in ROI
✅ 40% more qualified leads  
✅ 60% better customer retention

The secret? Personalized customer journey mapping.

Want to know how they did it? Hit reply and I'll share the complete playbook.

Best regards,
[Your Name]`
        },
        'email': `Subject: Your ${topic || 'business'} could grow 40% faster with this approach

Hi [Name],

I've been analyzing successful ${topic || 'marketing'} campaigns, and there's one pattern that stands out...

Companies that prioritize customer experience see:
• 40% faster growth
• 60% higher customer lifetime value
• 80% increase in referrals

Ready to implement this strategy? Let's chat!

Best,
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

The future belongs to brands that put customers first. Start implementing these strategies today and watch your ${topic || 'business'} transform.`,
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

      let selectedContent = ''
      
      if (contentType === 'social-post' && contentTemplates[contentType][platform as keyof typeof contentTemplates['social-post']]) {
        selectedContent = contentTemplates[contentType][platform as keyof typeof contentTemplates['social-post']]
      } else if (contentTemplates[contentType as keyof typeof contentTemplates]) {
        selectedContent = contentTemplates[contentType as keyof typeof contentTemplates] as string
      }

      setGeneratedContent(selectedContent || `🎯 Great ${contentType} content generated for ${platform}!\n\nTopic: ${topic || 'General Marketing'}\n\nThis AI-generated content would be customized based on your specific industry and target audience.`)
      setIsGenerating(false)
    }, 2000)
  }

  const handleGenerateIdeas = () => {
    console.log('Generate Ideas clicked!')
    setIsGenerating(true)
    
    setTimeout(() => {
      const newIdeas = [
        `💡 ${topic || 'Marketing'} Myth Busting Series: Debunk common misconceptions`,
        `🎯 Weekly ${topic || 'Business'} Tool Spotlight: Review and compare solutions`,
        `📊 Data Deep Dive: ${topic || 'Industry'} trends and insights`,
        `🤝 Behind-the-Scenes: Day in the life of a ${topic || 'marketing'} professional`,
        `🔥 Interactive ${topic || 'Marketing'} Quiz: Test your knowledge`,
        `📈 Case Study Breakdown: How ${topic || 'companies'} achieved 200% growth`,
        `🎨 Content Template Collection: Ready-to-use ${topic || 'marketing'} materials`,
        `🚀 Challenge Series: 30-day ${topic || 'growth'} transformation`,
        `💬 Expert Interview Series: ${topic || 'Industry'} leaders share insights`,
        `🎪 Live Event Strategy: ${topic || 'Marketing'} workshop planning`
      ]
      
      // Randomly select 5 ideas
      const shuffled = newIdeas.sort(() => 0.5 - Math.random())
      setGeneratedIdeas(shuffled.slice(0, 5))
      setIsGenerating(false)
    }, 1500)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <SparklesIcon />
          <h3 className="text-xl font-bold text-gray-900">AI Content Assistant</h3>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('suggestions')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'suggestions'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Smart Suggestions
        </button>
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
      </div>

      {/* Tab Content */}
      {activeTab === 'suggestions' && (
        <div className="space-y-4">
          <p className="text-gray-600 mb-4">AI-powered content suggestions based on your performance data and industry trends.</p>
          {suggestions.map((suggestion) => (
            <div key={suggestion.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900">{suggestion.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  suggestion.priority === 'High' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {suggestion.priority}
                </span>
              </div>
              <p className="text-gray-600 mb-3">{suggestion.content}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                  {suggestion.platform}
                </span>
                <div className="flex items-center space-x-1">
                  <ClockIcon />
                  <span>{suggestion.eta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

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
                <option value="twitter">Twitter</option>
                <option value="linkedin">LinkedIn</option>
                <option value="email">Email</option>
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
            onClick={handleGenerateContent}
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

      {activeTab === 'ideas' && (
        <div className="space-y-6">
          <p className="text-gray-600">Get creative content ideas tailored to your brand and audience.</p>
          
          <div className="grid grid-cols-1 gap-3">
            {generatedIdeas.length > 0 ? (
              generatedIdeas.map((idea, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 border border-green-200 rounded-lg bg-green-50 hover:border-green-300 transition-colors">
                  <LightBulbIcon />
                  <span className="text-gray-700">{idea}</span>
                </div>
              ))
            ) : (
              contentIdeas.map((idea, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                  <LightBulbIcon />
                  <span className="text-gray-700">{idea}</span>
                </div>
              ))
            )}
          </div>

          <button
            onClick={handleGenerateIdeas}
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

          {/* Clear Generated Ideas */}
          {generatedIdeas.length > 0 && (
            <button
              onClick={() => setGeneratedIdeas([])}
              className="w-full bg-gray-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-600 transition-colors"
            >
              Clear Generated Ideas
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default TestAIComponent
