import React, { useState } from 'react'
import { Palette, Type, Save, Download } from 'lucide-react'
import InputGroup from './InputGroup'

const BrandStyleConfigurator = () => {
  const [brandName, setBrandName] = useState('')
  const [colorPalette, setColorPalette] = useState({
    primary: '#4F46E5',
    secondary: '#06B6D4',
    accent: '#8B5CF6',
    neutral: '#6B7280'
  })
  const [fontStyle, setFontStyle] = useState('modern')
  const [illustrationStyle, setIllustrationStyle] = useState('minimalist')
  const [brandDescription, setBrandDescription] = useState('')

  const fontOptions = [
    { id: 'modern', name: 'Modern Sans-serif', example: 'Roboto, Inter, Poppins' },
    { id: 'classic', name: 'Classic Serif', example: 'Times, Georgia, Playfair' },
    { id: 'playful', name: 'Playful Rounded', example: 'Nunito, Comfortaa, Quicksand' },
    { id: 'tech', name: 'Tech Monospace', example: 'Fira Code, Space Mono' },
  ]

  const illustrationOptions = [
    { id: 'minimalist', name: 'Minimalist', description: 'Clean lines, simple shapes' },
    { id: 'detailed', name: 'Detailed', description: 'Rich illustrations with depth' },
    { id: 'hand-drawn', name: 'Hand-drawn', description: 'Organic, sketchy feel' },
    { id: 'geometric', name: 'Geometric', description: 'Angular, structured designs' },
  ]

  const handleColorChange = (colorType, value) => {
    setColorPalette(prev => ({
      ...prev,
      [colorType]: value
    }))
  }

  const handleSave = () => {
    const brandStyle = {
      brandName,
      colorPalette,
      fontStyle,
      illustrationStyle,
      brandDescription,
      createdAt: new Date().toISOString()
    }
    
    // Save to localStorage (in a real app, this would go to a backend)
    localStorage.setItem('brandStyle', JSON.stringify(brandStyle))
    alert('Brand style saved successfully!')
  }

  const loadExistingStyle = () => {
    const saved = localStorage.getItem('brandStyle')
    if (saved) {
      const brandStyle = JSON.parse(saved)
      setBrandName(brandStyle.brandName || '')
      setColorPalette(brandStyle.colorPalette || colorPalette)
      setFontStyle(brandStyle.fontStyle || 'modern')
      setIllustrationStyle(brandStyle.illustrationStyle || 'minimalist')
      setBrandDescription(brandStyle.brandDescription || '')
    }
  }

  React.useEffect(() => {
    loadExistingStyle()
  }, [])

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text-primary mb-4">Brand Style Configuration</h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Define your brand's aesthetic to ensure consistency across all AI-generated assets
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Brand Information</h2>
            <div className="space-y-4">
              <InputGroup
                label="Brand Name"
                placeholder="Enter your brand name"
                value={brandName}
                onChange={setBrandName}
              />
              
              <InputGroup
                label="Brand Description"
                placeholder="Describe your brand's personality, values, and target audience"
                value={brandDescription}
                onChange={setBrandDescription}
                type="textarea"
              />
            </div>
          </div>

          {/* Color Palette */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
              <Palette className="mr-2 h-5 w-5" />
              Color Palette
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(colorPalette).map(([colorType, color]) => (
                <div key={colorType} className="text-center">
                  <label className="block text-sm font-medium text-text-primary mb-2 capitalize">
                    {colorType}
                  </label>
                  <div className="relative">
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => handleColorChange(colorType, e.target.value)}
                      className="w-full h-16 rounded-md border-2 border-gray-300 cursor-pointer"
                    />
                    <div className="absolute bottom-1 left-1 right-1 bg-white bg-opacity-90 rounded text-xs text-center py-1">
                      {color}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4 flex items-center">
              <Type className="mr-2 h-5 w-5" />
              Typography Style
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fontOptions.map((font) => (
                <button
                  key={font.id}
                  onClick={() => setFontStyle(font.id)}
                  className={`p-4 rounded-md border-2 text-left transition-colors ${
                    fontStyle === font.id
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-semibold text-text-primary">{font.name}</div>
                  <div className="text-sm text-text-secondary">{font.example}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Illustration Style */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Illustration Style</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {illustrationOptions.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setIllustrationStyle(style.id)}
                  className={`p-4 rounded-md border-2 text-left transition-colors ${
                    illustrationStyle === style.id
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-semibold text-text-primary">{style.name}</div>
                  <div className="text-sm text-text-secondary">{style.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="btn-primary w-full flex items-center justify-center"
          >
            <Save className="mr-2 h-4 w-4" />
            Save Brand Style
          </button>
        </div>

        {/* Preview Panel */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Style Preview</h3>
          
          {/* Color Preview */}
          <div className="mb-6">
            <h4 className="font-medium text-text-primary mb-2">Color Palette</h4>
            <div className="flex space-x-2 mb-2">
              {Object.values(colorPalette).map((color, index) => (
                <div
                  key={index}
                  className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Typography Preview */}
          <div className="mb-6">
            <h4 className="font-medium text-text-primary mb-2">Typography</h4>
            <div className="p-3 bg-gray-50 rounded-md">
              <div className="text-lg font-bold" style={{ color: colorPalette.primary }}>
                {brandName || 'Brand Name'}
              </div>
              <div className="text-sm text-text-secondary">
                {fontOptions.find(f => f.id === fontStyle)?.name}
              </div>
            </div>
          </div>

          {/* Style Summary */}
          <div className="mb-6">
            <h4 className="font-medium text-text-primary mb-2">Style Summary</h4>
            <div className="text-sm text-text-secondary space-y-1">
              <div>Font: {fontOptions.find(f => f.id === fontStyle)?.name}</div>
              <div>Illustration: {illustrationOptions.find(s => s.id === illustrationStyle)?.name}</div>
              <div>Colors: {Object.keys(colorPalette).length} defined</div>
            </div>
          </div>

          {/* Export Options */}
          <div className="space-y-2">
            <button className="btn-secondary w-full text-sm flex items-center justify-center">
              <Download className="mr-2 h-4 w-4" />
              Export Style Guide
            </button>
          </div>

          {/* Guidelines */}
          <div className="mt-6 p-4 bg-blue-50 rounded-md">
            <h4 className="font-medium text-text-primary mb-2">💡 Usage Guidelines</h4>
            <div className="text-xs text-text-secondary space-y-1">
              <div>• All future generations will use this style</div>
              <div>• Update anytime to refine your brand</div>
              <div>• Export for team consistency</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BrandStyleConfigurator