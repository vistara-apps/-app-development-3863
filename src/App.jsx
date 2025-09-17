import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import ImageGenerator from './components/ImageGenerator'
import CopyGenerator from './components/CopyGenerator'
import BrandStyleConfigurator from './components/BrandStyleConfigurator'
import IdeaAugmentation from './components/IdeaAugmentation'
import { UserProvider } from './context/UserContext'
import { ProjectProvider } from './context/ProjectContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />
      case 'visual-generator':
        return <ImageGenerator />
      case 'copy-generator':
        return <CopyGenerator />
      case 'brand-style':
        return <BrandStyleConfigurator />
      case 'idea-augmentation':
        return <IdeaAugmentation />
      default:
        return <Dashboard onNavigate={setActiveTab} />
    }
  }

  return (
    <UserProvider>
      <ProjectProvider>
        <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
          {renderContent()}
        </AppShell>
      </ProjectProvider>
    </UserProvider>
  )
}

export default App