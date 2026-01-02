import { format, isAfter, isBefore, isToday, isPast, startOfDay, endOfDay } from 'date-fns'

/**
 * Format a date to a readable string
 */
export const formatDate = (date, formatString = 'MMM dd, yyyy') => {
  if (!date) return ''
  return format(new Date(date), formatString)
}

/**
 * Check if a date is overdue
 */
export const isOverdue = (dueDate) => {
  if (!dueDate) return false
  return isPast(new Date(dueDate)) && !isToday(new Date(dueDate))
}

/**
 * Check if a date is today
 */
export const isDueToday = (dueDate) => {
  if (!dueDate) return false
  return isToday(new Date(dueDate))
}

/**
 * Generate a unique ID
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Calculate completion percentage of subtasks
 */
export const calculateSubtaskProgress = (subtasks) => {
  if (!subtasks || subtasks.length === 0) return 0
  const completed = subtasks.filter(st => st.completed).length
  return Math.round((completed / subtasks.length) * 100)
}

/**
 * Filter tasks by search query
 */
export const filterTasksBySearch = (tasks, query) => {
  if (!query) return tasks
  const lowerQuery = query.toLowerCase()
  return tasks.filter(task =>
    task.title.toLowerCase().includes(lowerQuery) ||
    task.description?.toLowerCase().includes(lowerQuery) ||
    task.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}

/**
 * Filter tasks by project
 */
export const filterTasksByProject = (tasks, projectId) => {
  if (!projectId || projectId === 'all') return tasks
  return tasks.filter(task => task.projectId === projectId)
}

/**
 * Filter tasks by priority
 */
export const filterTasksByPriority = (tasks, priority) => {
  if (!priority || priority === 'all') return tasks
  return tasks.filter(task => task.priority === priority)
}

/**
 * Filter tasks by status
 */
export const filterTasksByStatus = (tasks, status) => {
  if (!status || status === 'all') return tasks
  return tasks.filter(task => task.status === status)
}

/**
 * Filter tasks by date range
 */
export const filterTasksByDateRange = (tasks, startDate, endDate) => {
  if (!startDate && !endDate) return tasks
  
  return tasks.filter(task => {
    if (!task.dueDate) return false
    const taskDate = new Date(task.dueDate)
    
    if (startDate && endDate) {
      return isAfter(taskDate, startOfDay(new Date(startDate))) && 
             isBefore(taskDate, endOfDay(new Date(endDate)))
    } else if (startDate) {
      return isAfter(taskDate, startOfDay(new Date(startDate)))
    } else {
      return isBefore(taskDate, endOfDay(new Date(endDate)))
    }
  })
}

/**
 * Sort tasks by due date
 */
export const sortTasksByDueDate = (tasks, ascending = true) => {
  return [...tasks].sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0
    if (!a.dueDate) return 1
    if (!b.dueDate) return -1
    
    const dateA = new Date(a.dueDate)
    const dateB = new Date(b.dueDate)
    
    return ascending ? dateA - dateB : dateB - dateA
  })
}

/**
 * Sort tasks by priority
 */
export const sortTasksByPriority = (tasks) => {
  const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 }
  return [...tasks].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
}

/**
 * Get tasks for a specific date (for calendar view)
 */
export const getTasksForDate = (tasks, date) => {
  return tasks.filter(task => {
    if (!task.dueDate) return false
    const taskDate = startOfDay(new Date(task.dueDate))
    const targetDate = startOfDay(new Date(date))
    return taskDate.getTime() === targetDate.getTime()
  })
}

/**
 * Truncate text to a specified length
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

/**
 * Get initials from a string
 */
export const getInitials = (text) => {
  if (!text) return ''
  return text
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}

/**
 * Deep clone an object
 */
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj))
}
