import React, { createContext, useContext, useState, useEffect } from 'react'

const ProjectContext = createContext()

export const useProject = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider')
  }
  return context
}

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([])
  const [currentProject, setCurrentProject] = useState(null)
  const [generations, setGenerations] = useState([])

  useEffect(() => {
    // Load projects from localStorage
    const savedProjects = localStorage.getItem('projects')
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects))
    }

    const savedGenerations = localStorage.getItem('generations')
    if (savedGenerations) {
      setGenerations(JSON.parse(savedGenerations))
    }
  }, [])

  const saveProjects = (updatedProjects) => {
    setProjects(updatedProjects)
    localStorage.setItem('projects', JSON.stringify(updatedProjects))
  }

  const saveGenerations = (updatedGenerations) => {
    setGenerations(updatedGenerations)
    localStorage.setItem('generations', JSON.stringify(updatedGenerations))
  }

  const createProject = (name, description = '') => {
    const newProject = {
      projectId: `project-${Date.now()}`,
      name,
      description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    const updatedProjects = [...projects, newProject]
    saveProjects(updatedProjects)
    setCurrentProject(newProject)
    return newProject
  }

  const addGeneration = (type, prompt, result, projectId = null) => {
    const generation = {
      generationId: `gen-${Date.now()}`,
      projectId: projectId || currentProject?.projectId,
      type, // 'visual' or 'copy' or 'idea'
      prompt,
      result,
      createdAt: new Date().toISOString()
    }
    
    const updatedGenerations = [generation, ...generations]
    saveGenerations(updatedGenerations)
    return generation
  }

  const getProjectGenerations = (projectId) => {
    return generations.filter(gen => gen.projectId === projectId)
  }

  const value = {
    projects,
    currentProject,
    setCurrentProject,
    generations,
    createProject,
    addGeneration,
    getProjectGenerations
  }

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>
}