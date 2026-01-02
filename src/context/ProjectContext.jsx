import React, { createContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'
import { initialProjects } from '../data/initialProjects'
import { generateId } from '../utils/helpers'

export const ProjectContext = createContext()

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useLocalStorage(STORAGE_KEYS.PROJECTS, initialProjects)

  // Create a new project
  const createProject = useCallback((projectData) => {
    const newProject = {
      id: generateId(),
      ...projectData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setProjects(prev => [...prev, newProject])
    return newProject
  }, [setProjects])

  // Update an existing project
  const updateProject = useCallback((id, updates) => {
    setProjects(prev => prev.map(project =>
      project.id === id
        ? { ...project, ...updates, updatedAt: new Date().toISOString() }
        : project
    ))
  }, [setProjects])

  // Delete a project
  const deleteProject = useCallback((id) => {
    setProjects(prev => prev.filter(project => project.id !== id))
  }, [setProjects])

  // Get a single project by ID
  const getProject = useCallback((id) => {
    return projects.find(project => project.id === id)
  }, [projects])

  const value = {
    projects,
    createProject,
    updateProject,
    deleteProject,
    getProject
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}
