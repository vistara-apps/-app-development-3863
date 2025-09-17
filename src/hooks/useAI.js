import { useUser } from '../context/UserContext'
import { useProject } from '../context/ProjectContext'
import OpenAI from 'openai'

export const useAI = () => {
  const { updateGenerationsUsed, canGenerate } = useUser()
  const { addGeneration } = useProject()

  // Initialize OpenAI client
  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  const generateImage = async (prompt, style, category) => {
    if (!canGenerate()) {
      throw new Error('Generation limit reached. Please upgrade your plan.')
    }

    try {
      // For demo purposes, we'll return a placeholder
      // In a real app, you'd call an image generation API
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API call
      
      const result = {
        id: `img-${Date.now()}`,
        url: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000)}?w=400&h=400&fit=crop&auto=format`,
        prompt,
        style,
        category,
        createdAt: new Date().toISOString()
      }

      updateGenerationsUsed(1)
      addGeneration('visual', prompt, result)
      
      return result
    } catch (error) {
      console.error('Image generation failed:', error)
      throw new Error('Failed to generate image. Please try again.')
    }
  }

  const generateCopy = async (prompt, tone, copyType, length) => {
    if (!canGenerate()) {
      throw new Error('Generation limit reached. Please upgrade your plan.')
    }

    try {
      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: `You are a professional copywriter. Generate 4 variations of marketing copy based on the user's prompt. 
            
            Tone: ${tone}
            Type: ${copyType}
            Length: ${length}
            
            Each variation should be distinct but maintain the core message. Return the response as a JSON array with objects containing 'text' and 'metrics' (character count and word count).`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 1000
      })

      let variations
      try {
        variations = JSON.parse(completion.choices[0].message.content)
      } catch {
        // Fallback if JSON parsing fails
        const text = completion.choices[0].message.content
        variations = [
          {
            text,
            metrics: {
              characters: text.length,
              words: text.split(' ').length
            }
          }
        ]
      }

      // Ensure we have the correct format
      const formattedVariations = variations.map((v, index) => ({
        id: `copy-${Date.now()}-${index}`,
        text: v.text || v,
        metrics: v.metrics || {
          characters: (v.text || v).length,
          words: (v.text || v).split(' ').length
        }
      }))

      updateGenerationsUsed(1)
      addGeneration('copy', prompt, formattedVariations)
      
      return formattedVariations
    } catch (error) {
      console.error('Copy generation failed:', error)
      
      // Fallback to mock data for demo
      const mockVariations = [
        {
          id: `copy-${Date.now()}-1`,
          text: `Transform your ${prompt} with our innovative solution! 🚀 Experience the difference that cutting-edge technology can make for your business.`,
          metrics: { characters: 138, words: 21 }
        },
        {
          id: `copy-${Date.now()}-2`,
          text: `Ready to revolutionize ${prompt}? Join thousands of satisfied customers who've discovered the power of our platform. Get started today!`,
          metrics: { characters: 134, words: 20 }
        }
      ]
      
      updateGenerationsUsed(1)
      addGeneration('copy', prompt, mockVariations)
      
      return mockVariations
    }
  }

  const generateIdeas = async (input, category, creativityLevel) => {
    if (!canGenerate()) {
      throw new Error('Generation limit reached. Please upgrade your plan.')
    }

    try {
      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: `You are a creative innovation consultant. Generate 4 unique, actionable ideas based on the user's input.
            
            Category: ${category}
            Creativity Level: ${creativityLevel}
            
            For each idea, provide:
            - A compelling title
            - A detailed description (2-3 sentences)
            - 3 relevant tags
            
            Return as JSON array with objects containing 'title', 'description', 'tags', 'category', and 'creativity' fields.`
          },
          {
            role: "user",
            content: input
          }
        ],
        temperature: creativityLevel === 'wild' ? 1.0 : creativityLevel === 'bold' ? 0.8 : 0.6,
        max_tokens: 1500
      })

      let ideas
      try {
        ideas = JSON.parse(completion.choices[0].message.content)
      } catch {
        // Fallback if JSON parsing fails
        ideas = [{
          title: "AI-Powered Innovation",
          description: `An innovative approach to ${input} that leverages cutting-edge technology and creative thinking.`,
          tags: ["Innovation", "AI", "Creative"],
          category,
          creativity: creativityLevel
        }]
      }

      const formattedIdeas = ideas.map((idea, index) => ({
        id: `idea-${Date.now()}-${index}`,
        title: idea.title,
        description: idea.description,
        tags: idea.tags || ["Creative", "Innovation", "Strategy"],
        category: idea.category || category,
        creativity: idea.creativity || creativityLevel
      }))

      updateGenerationsUsed(1)
      addGeneration('idea', input, formattedIdeas)
      
      return formattedIdeas
    } catch (error) {
      console.error('Idea generation failed:', error)
      
      // Fallback to mock data
      const mockIdeas = [
        {
          id: `idea-${Date.now()}-1`,
          title: "Innovative Solution Approach",
          description: `A fresh perspective on ${input} that combines proven strategies with emerging trends.`,
          tags: ["Innovation", "Strategy", "Growth"],
          category,
          creativity: creativityLevel
        }
      ]
      
      updateGenerationsUsed(1)
      addGeneration('idea', input, mockIdeas)
      
      return mockIdeas
    }
  }

  return {
    generateImage,
    generateCopy,
    generateIdeas,
    canGenerate
  }
}