import React, { createContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS, TASK_STATUS } from '../utils/constants'
import { initialTasks } from '../data/initialTasks'
import { generateId } from '../utils/helpers'

export const TaskContext = createContext()

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage(STORAGE_KEYS.TASKS, initialTasks)

  // Create a new task
  const createTask = useCallback((taskData) => {
    const newTask = {
      id: generateId(),
      title: '',
      description: '',
      status: TASK_STATUS.TODO,
      priority: 'medium',
      tags: [],
      subtasks: [],
      ...taskData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setTasks(prev => [...prev, newTask])
    return newTask
  }, [setTasks])

  // Update an existing task
  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(task => {
      if (task.id === id) {
        const updatedTask = { 
          ...task, 
          ...updates, 
          updatedAt: new Date().toISOString() 
        }
        
        // If task is being marked as completed, add completedAt timestamp
        if (updates.status === TASK_STATUS.COMPLETED && task.status !== TASK_STATUS.COMPLETED) {
          updatedTask.completedAt = new Date().toISOString()
        }
        
        // If task is being uncompleted, remove completedAt
        if (updates.status !== TASK_STATUS.COMPLETED && task.status === TASK_STATUS.COMPLETED) {
          delete updatedTask.completedAt
        }
        
        return updatedTask
      }
      return task
    }))
  }, [setTasks])

  // Delete a task
  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(task => task.id !== id))
  }, [setTasks])

  // Get a single task by ID
  const getTask = useCallback((id) => {
    return tasks.find(task => task.id === id)
  }, [tasks])

  // Get tasks by project ID
  const getTasksByProject = useCallback((projectId) => {
    return tasks.filter(task => task.projectId === projectId)
  }, [tasks])

  // Get tasks by status
  const getTasksByStatus = useCallback((status) => {
    return tasks.filter(task => task.status === status)
  }, [tasks])

  // Add a subtask to a task
  const addSubtask = useCallback((taskId, subtaskTitle) => {
    const newSubtask = {
      id: generateId(),
      title: subtaskTitle,
      completed: false
    }
    
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? {
            ...task,
            subtasks: [...(task.subtasks || []), newSubtask],
            updatedAt: new Date().toISOString()
          }
        : task
    ))
    
    return newSubtask
  }, [setTasks])

  // Update a subtask
  const updateSubtask = useCallback((taskId, subtaskId, updates) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? {
            ...task,
            subtasks: task.subtasks.map(st =>
              st.id === subtaskId ? { ...st, ...updates } : st
            ),
            updatedAt: new Date().toISOString()
          }
        : task
    ))
  }, [setTasks])

  // Delete a subtask
  const deleteSubtask = useCallback((taskId, subtaskId) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? {
            ...task,
            subtasks: task.subtasks.filter(st => st.id !== subtaskId),
            updatedAt: new Date().toISOString()
          }
        : task
    ))
  }, [setTasks])

  // Toggle subtask completion
  const toggleSubtask = useCallback((taskId, subtaskId) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? {
            ...task,
            subtasks: task.subtasks.map(st =>
              st.id === subtaskId ? { ...st, completed: !st.completed } : st
            ),
            updatedAt: new Date().toISOString()
          }
        : task
    ))
  }, [setTasks])

  // Reorder subtasks within a task (for drag & drop)
  const reorderSubtasks = useCallback((taskId, newSubtasks) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? { ...task, subtasks: newSubtasks, updatedAt: new Date().toISOString() }
        : task
    ))
  }, [setTasks])

  const value = {
    tasks,
    createTask,
    updateTask,
    deleteTask,
    getTask,
    getTasksByProject,
    getTasksByStatus,
    addSubtask,
    updateSubtask,
    deleteSubtask,
    toggleSubtask,
    reorderSubtasks
  }

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}
