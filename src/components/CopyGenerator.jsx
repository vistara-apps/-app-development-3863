import React, { useState } from 'react'
import { FileText, RefreshCw, Copy, Download } from 'lucide-react'
import InputGroup from './InputGroup'
import { useAI } from '../hooks/useAI'

const CopyGenerator = () => {
  const [prompt, setPrompt] = useState('')
  const [tone, setTone] = useState('professional')
  const [copyType, setCopyType] = useState('social-media')
  const [length, setLength] = useState('medium')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedCopy, setGeneratedCopy] = useState([])
  const { generateCopy } = useAI()

  const tones = [
    { id: 'professional', name: 'Professional', emoji: '💼' },
    { id: 'casual', name: 'Casual', emoji: '😊' },
    { id: 'playful', name: 'Playful', emoji: '🎉' },
    { id: 'urgent', name: 'Urgent', emoji: '⚡' },
    { id: 'inspirational', name: 'Inspirational', emoji: '✨' },
    { id: 'conversational', name: 'Conversational', emoji: '💬' },
  ]

  const copyTypes = [
    { id: 'social-media', name: 'Social Media Posts' },
    { id: 'ad-copy', name: 'Ad Copy' },
    { id: 'email-subject', name: 'Email Subject Lines' },
    { id: 'headlines', name: 'Headlines' },
    { id: 'product-descriptions', name: 'Product Descriptions' },
    { id: 'call-to-action', name: 'Call-to-Action' },
  ]

  const lengths = [
    { id: 'short', name: 'Short (1-2 sentences)' },
    { id: 'medium', name: 'Medium (3-5 sentences)' },
    { id: 'long', name: 'Long (6+ sentences)' },
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    try {
      const variations = await generateCopy(prompt, tone, copyType, length)
      setGeneratedCopy(variations)
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const mockGeneratedCopy = [
    {
      id: 1,
      text: "🚀 Transform your workflow with AI-powered automation! Discover how leading companies are saving 40% on operational costs while boosting productivity. Ready to join the revolution? #AIAutomation #Productivity",
      metrics: { characters: 198, words: 28 }
    },
    {
      id: 2,
      text: "Revolutionary AI automation is here! Cut costs by 40% and supercharge your team's productivity. Don't get left behind - embrace the future of work today! 💪 #Innovation #WorkSmarter",
      metrics: { characters: 179, words: 27 }
    },
    {
      id: 3,
      text: "Say goodbye to repetitive tasks forever! 🎯 Our AI automation platform helps businesses like yours save time, reduce costs, and focus on what truly matters. Join thousands of satisfied customers! #AIRevolution",
      metrics: { characters: 205, words: 30 }
    },
    {
      id: 4,
      text: "What if you could automate 80% of your routine work? With our AI platform, it's not just possible - it's happening right now for 10,000+ businesses worldwide. Your turn! ⚡ #Automation #Efficiency",
      metrics: { characters: 192, words: 29 }
    }
  ]

  const displayCopy = generatedCopy.length > 0 ? generatedCopy : mockGeneratedCopy

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-4">Automated Content Variation</h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Generate multiple variations of marketing copy for A/B testing and platform optimization
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generation Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Input Section */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
              <FileText className="mr-2 h-5 w-5" />
              Create Copy Variations
            </h2>
            
            <div className="space-y-4">
              <InputGroup
                label="Describe your core message"
                placeholder="e.g., promoting a new AI automation tool that saves time and reduces costs"
                value={prompt}
                onChange={setPrompt}
                type="textarea"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Content Type</label>
                  <select
                    value={copyType}
                    onChange={(e) => setCopyType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {copyTypes.map(type => (
                      <option key={type.id} value={type.id}>{type.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Tone</label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {tones.map(t => (
                      <option key={t.id} value={t.id}>{t.emoji} {t.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Length</label>
                  <select
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {lengths.map(l => (
                      <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="btn-primary w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="animate-spin mr-2 h-4 w-4" />
                    Generating Variations...
                  </>
                ) : (
                  <>
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Copy Variations
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Generated Variations</h3>
            <div className="space-y-4">
              {displayCopy.map((copy, index) => (
                <div key={copy.id} className="border border-gray-200 rounded-md p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-medium text-primary">Variation {index + 1}</span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => copyToClipboard(copy.text)}
                        className="p-1 text-text-secondary hover:text-primary transition-colors"
                        title="Copy to clipboard"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-text-primary mb-3">{copy.text}</p>
                  <div className="flex space-x-4 text-xs text-text-secondary">
                    <span>{copy.metrics.characters} characters</span>
                    <span>{copy.metrics.words} words</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Settings Panel */}
        <div className="space-y-6">
          {/* Tone Preview */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Tone Options</h3>
            <div className="space-y-2">
              {tones.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTone(t.id)}
                  className={`w-full p-3 rounded-md text-left transition-colors ${
                    tone === t.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-50 hover:bg-gray-100 text-text-primary'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="text-lg mr-3">{t.emoji}</span>
                    <span className="font-medium">{t.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Best Practices */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">💡 Best Practices</h3>
            <div className="space-y-3 text-sm text-text-secondary">
              <div className="flex items-start space-x-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Include specific benefits and outcomes</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Mention your target audience</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Add emotional triggers and urgency</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Test multiple variations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CopyGenerator