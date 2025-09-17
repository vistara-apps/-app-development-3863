import React, { useState } from 'react'
import { Download, RefreshCw, Settings2, Palette } from 'lucide-react'
import InputGroup from './InputGroup'
import { useAI } from '../hooks/useAI'

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('modern')
  const [category, setCategory] = useState('icon')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState([])
  const { generateImage } = useAI()

  const styles = [
    { id: 'modern', name: 'Modern', preview: '🎨' },
    { id: 'minimalist', name: 'Minimalist', preview: '⚪' },
    { id: 'vintage', name: 'Vintage', preview: '🎞️' },
    { id: 'hand-drawn', name: 'Hand-drawn', preview: '✏️' },
    { id: 'geometric', name: 'Geometric', preview: '🔷' },
    { id: 'organic', name: 'Organic', preview: '🌿' },
  ]

  const categories = [
    { id: 'icon', name: 'Icons' },
    { id: 'illustration', name: 'Illustrations' },
    { id: 'pattern', name: 'Patterns' },
    { id: 'logo', name: 'Logos' },
    { id: 'background', name: 'Backgrounds' },
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    try {
      const result = await generateImage(prompt, style, category)
      setGeneratedImages(prev => [result, ...prev])
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const mockGeneratedImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=300&fit=crop',
      prompt: 'Minimalist tech startup logo',
      style: 'modern',
      category: 'logo'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=300&h=300&fit=crop',
      prompt: 'Abstract geometric pattern',
      style: 'geometric',
      category: 'pattern'
    }
  ]

  const displayImages = generatedImages.length > 0 ? generatedImages : mockGeneratedImages

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-4">Niche Visual Asset Generator</h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Generate unique visual assets tailored to your specific needs with AI-powered customization
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generation Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Input Section */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
              <Palette className="mr-2 h-5 w-5" />
              Create Your Visual Asset
            </h2>
            
            <div className="space-y-4">
              <InputGroup
                label="Describe your visual asset"
                placeholder="e.g., minimalist tech startup logo with blue and white colors"
                value={prompt}
                onChange={setPrompt}
                type="textarea"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">Category</label>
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
                  <label className="block text-sm font-medium text-text-primary mb-2">Style</label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {styles.map(s => (
                      <option key={s.id} value={s.id}>{s.preview} {s.name}</option>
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
                    Generating...
                  </>
                ) : (
                  <>
                    <Palette className="mr-2 h-4 w-4" />
                    Generate Visual Asset
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Grid */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Generated Assets</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {displayImages.map((image) => (
                <div key={image.id} className="group relative">
                  <img
                    src={image.url}
                    alt={image.prompt}
                    className="w-full h-32 object-cover rounded-md"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 rounded-md flex items-center justify-center">
                    <button className="btn-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-text-secondary mt-2 line-clamp-2">{image.prompt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Style Preview Panel */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
            <Settings2 className="mr-2 h-4 w-4" />
            Style Options
          </h3>
          
          <div className="space-y-3">
            {styles.map((s) => (
              <button
                key={s.id}
                onClick={() => setStyle(s.id)}
                className={`w-full p-3 rounded-md text-left transition-colors ${
                  style === s.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-50 hover:bg-gray-100 text-text-primary'
                }`}
              >
                <div className="flex items-center">
                  <span className="text-lg mr-3">{s.preview}</span>
                  <span className="font-medium">{s.name}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-md">
            <h4 className="font-medium text-text-primary mb-2">💡 Pro Tip</h4>
            <p className="text-sm text-text-secondary">
              Be specific in your descriptions. Include colors, mood, and intended use for better results.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ImageGenerator