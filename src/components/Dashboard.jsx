import React from 'react'
import { Palette, FileText, Lightbulb, TrendingUp, Clock, Star } from 'lucide-react'

const Dashboard = ({ onNavigate }) => {
  const quickActions = [
    {
      id: 'visual-generator',
      title: 'Generate Visual Asset',
      description: 'Create unique icons, illustrations, and patterns',
      icon: Palette,
      color: 'bg-purple-500',
    },
    {
      id: 'copy-generator',
      title: 'Generate Copy Variations',
      description: 'Create multiple marketing copy variations',
      icon: FileText,
      color: 'bg-blue-500',
    },
    {
      id: 'idea-augmentation',
      title: 'Get Ideas',
      description: 'Spark creativity with AI-powered suggestions',
      icon: Lightbulb,
      color: 'bg-yellow-500',
    },
  ]

  const recentGenerations = [
    { id: 1, type: 'Visual', title: 'Tech Startup Logo', time: '2 hours ago' },
    { id: 2, type: 'Copy', title: 'Social Media Campaign', time: '5 hours ago' },
    { id: 3, type: 'Visual', title: 'App Icon Set', time: '1 day ago' },
  ]

  const stats = [
    { label: 'Generations This Month', value: '47', icon: TrendingUp },
    { label: 'Projects Created', value: '12', icon: Star },
    { label: 'Time Saved', value: '23h', icon: Clock },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Hero Section */}
      <div className="card p-8 text-center bg-gradient-to-r from-primary to-accent text-white">
        <h1 className="text-4xl font-bold mb-4">Welcome to CanvasCrafter AI</h1>
        <p className="text-xl mb-6 opacity-90">Your AI-Powered Co-Creator for Unique Visuals & Copy</p>
        <button 
          onClick={() => onNavigate('visual-generator')}
          className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Start Creating
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card p-6">
              <div className="flex items-center">
                <div className="bg-primary p-3 rounded-lg">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                  <p className="text-text-secondary">{stat.label}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <div
                key={action.id}
                onClick={() => onNavigate(action.id)}
                className="card p-6 cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              >
                <div className={`${action.color} p-3 rounded-lg w-fit mb-4`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">{action.title}</h3>
                <p className="text-text-secondary">{action.description}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Generations */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-6">Recent Generations</h2>
        <div className="card">
          {recentGenerations.map((item, index) => (
            <div
              key={item.id}
              className={`p-4 flex items-center justify-between ${
                index !== recentGenerations.length - 1 ? 'border-b border-gray-200' : ''
              }`}
            >
              <div className="flex items-center">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  item.type === 'Visual' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                }`}>
                  {item.type}
                </div>
                <div className="ml-4">
                  <p className="font-medium text-text-primary">{item.title}</p>
                  <p className="text-sm text-text-secondary">{item.time}</p>
                </div>
              </div>
              <button className="text-primary hover:text-primary/80 text-sm font-medium">
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard