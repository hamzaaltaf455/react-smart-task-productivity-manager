import { useState, useMemo } from 'react'
import {
  filterTasksBySearch,
  filterTasksByProject,
  filterTasksByPriority,
  filterTasksByStatus,
  filterTasksByDateRange
} from '../utils/helpers'

/**
 * Custom hook for filtering and searching tasks
 */
export const useFilters = (tasks) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState('all')
  const [selectedPriority, setSelectedPriority] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)

  // Apply all filters
  const filteredTasks = useMemo(() => {
    let result = tasks

    // Apply search filter
    result = filterTasksBySearch(result, searchQuery)

    // Apply project filter
    result = filterTasksByProject(result, selectedProject)

    // Apply priority filter
    result = filterTasksByPriority(result, selectedPriority)

    // Apply status filter
    result = filterTasksByStatus(result, selectedStatus)

    // Apply date range filter
    result = filterTasksByDateRange(result, startDate, endDate)

    return result
  }, [tasks, searchQuery, selectedProject, selectedPriority, selectedStatus, startDate, endDate])

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('')
    setSelectedProject('all')
    setSelectedPriority('all')
    setSelectedStatus('all')
    setStartDate(null)
    setEndDate(null)
  }

  // Check if any filters are active
  const hasActiveFilters = searchQuery || 
    selectedProject !== 'all' || 
    selectedPriority !== 'all' || 
    selectedStatus !== 'all' || 
    startDate || 
    endDate

  return {
    // Filtered data
    filteredTasks,
    
    // Filter states
    searchQuery,
    selectedProject,
    selectedPriority,
    selectedStatus,
    startDate,
    endDate,
    
    // Filter setters
    setSearchQuery,
    setSelectedProject,
    setSelectedPriority,
    setSelectedStatus,
    setStartDate,
    setEndDate,
    
    // Utilities
    resetFilters,
    hasActiveFilters
  }
}
