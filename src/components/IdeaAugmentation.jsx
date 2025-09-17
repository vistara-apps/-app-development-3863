import React, { useState } from 'react'
import { Lightbulb, RefreshCw, Sparkles, Target, Zap } from 'lucide-react'
import InputGroup from './InputGroup'
import { useAI } from '../hooks/useAI'

const IdeaAugmentation = () => {
  const [input, setInput] = useState('')
  const [category, setCategory] = useState('general')
  const [creativityLevel, setCreativityLevel] = useState('balanced')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedIdeas, setGeneratedIdeas] = useState([])
  const { generateIdeas } = useAI()

  const categories = [
    { id: 'general', name: 'General Creative Ideas', icon: Lightbulb },
    { id: 'marketing', name: 'Marketing Campaigns', icon: Target },
    { id: 'product', name: 'Product Features', icon: Zap },
    { id: 'content', name: 'Content Themes', icon: Sparkles },
  ]

  const creativityLevels = [
    { id: 'conservative', name: 'Conservative', description: 'Safe, proven concepts' },
    { id: 'balanced', name: 'Balanced', description: 'Mix of safe and innovative' },
    { id: 'bold', name: 'Bold', description: 'Cutting-edge, experimental' },
    { id: 'wild', name: 'Wild', description: 'Completely unconventional' },
  ]

  const handleGenerate = async () => {
    if (!input.trim()) return

    setIsGenerating(true)
    try {
      const ideas = await generateIdeas(input, category, creativityLevel)
      setGeneratedIdeas(ideas)
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const mockIdeas = [
    {
      id: 1,
      title: "Interactive AR Product Demos",
      description: "Create augmented reality experiences where customers can visualize products in their own space before purchasing. Perfect for furniture, home decor, or fashion.",
      category: "marketing",
      tags: ["AR", "Interactive", "E-commerce"],
      creativity: "bold"
    },
    {
      id: 2,
      title: "Micro-Learning Gamification",
      description: "Break down complex topics into 30-second learning modules with achievement badges and leaderboards. Ideal for employee training or customer education.",
      category: "product",
      tags: ["Gamification", "Education", "Engagement"],
      creativity: "balanced"
    },
    {
      id: 3,
      title: "Community-Driven Content Calendar",
      description: "Let your audience vote on and suggest content topics through a dedicated platform. Creates engagement while solving the 'what to post' problem.",
      category: "content",
      tags: ["Community", "User-Generated", "Planning"],
      creativity: "balanced"
    },
    {
      id: 4,
      title: "Emotion-Based Product Recommendations",
      description: "Use AI to analyze customer mood through their interaction patterns and suggest products that match their emotional state. Revolutionary personalization approach.",
      category: "marketing",
      tags: ["AI", "Personalization", "Psychology"],
      creativity: "bold"
    }
  ]

  const displayIdeas = generatedIdeas.length > 0 ? generatedIdeas : mockIdeas

  const getCreativityColor = (level) => {
    switch (level) {
      case 'conservative': return 'bg-green-100 text-green-800'
      case 'balanced': return 'bg-blue-100 text-blue-800'
      case 'bold': return 'bg-purple-100 text-purple-800'
      case 'wild': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'marketing': return 'bg-orange-100 text-orange-800'
      case 'product': return 'bg-green-100 text-green-800'
      case 'content': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-4">AI Idea Augmentation</h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Overcome creative blocks and spark new ideas with AI-powered brainstorming
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generation Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Input Section */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
              <Lightbulb className="mr-2 h-5 w-5" />
              Spark New Ideas
            </h2>
            
            <div className="space-y-4">
              <InputGroup
                label="What are you working on?"
                placeholder="e.g., launching a sustainable fashion brand, creating engaging social media content, improving customer onboarding"
                value={input}
                onChange={setInput}
                type="textarea"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Focus Area</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Creativity Level</label>
                  <select
                    value={creativityLevel}
                    onChange={(e) => setCreativityLevel(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {creativityLevels.map(level => (
                      <option key={level.id} value={level.id}>{level.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!input.trim() || isGenerating}
                className="btn-primary w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="animate-spin mr-2 h-4 w-4" />
                    Generating Ideas...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Ideas
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Ideas Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary">Generated Ideas</h3>
            {displayIdeas.map((idea) => (
              <div key={idea.id} className="card p-6 hover:shadow-lg transition-all duration-200">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-lg font-semibold text-text-primary">{idea.title}</h4>
                  <div className="flex space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(idea.category)}`}>
                      {categories.find(c => c.id === idea.category)?.name || idea.category}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCreativityColor(idea.creativity)}`}>
                      {idea.creativity}
                    </span>
                  </div>
                </div>
                
                <p className="text-text-secondary mb-4">{idea.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {idea.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings Panel */}
        <div className="space-y-6">
          {/* Creativity Levels */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Creativity Levels</h3>
            <div className="space-y-3">
              {creativityLevels.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setCreativityLevel(level.id)}
                  className={`w-full p-3 rounded-md text-left transition-colors ${
                    creativityLevel === level.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-50 hover:bg-gray-100 text-text-primary'
                  }`}
                >
                  <div className="font-medium">{level.name}</div>
                  <div className={`text-sm ${creativityLevel === level.id ? 'text-white opacity-90' : 'text-text-secondary'}`}>
                    {level.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Focus Areas */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Focus Areas</h3>
            <div className="space-y-2">
              {categories.map((cat) => {
                const Icon = cat.icon
                return (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`w-full p-3 rounded-md text-left transition-colors ${
                      category === cat.id
                        ? 'bg-primary text-white'
                        : 'bg-gray-50 hover:bg-gray-100 text-text-primary'
                    }`}
                  >
                    <div className="flex items-center">
                      <Icon className="mr-3 h-5 w-5" />
                      <span className="font-medium">{cat.name}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Tips */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">💡 Tips for Better Ideas</h3>
            <div className="space-y-3 text-sm text-text-secondary">
              <div className="flex items-start space-x-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Be specific about your challenges</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Include your target audience</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Mention constraints or requirements</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Try different creativity levels</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IdeaAugmentation