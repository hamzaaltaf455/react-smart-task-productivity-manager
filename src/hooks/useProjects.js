import { useContext } from 'react'
import { ProjectContext } from '../context/ProjectContext'

/**
 * Custom hook to use the Project context
 */
export const useProjects = () => {
  const context = useContext(ProjectContext)
  
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider')
  }
  
  return context
}
