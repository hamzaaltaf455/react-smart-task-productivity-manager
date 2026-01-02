import { TASK_STATUS } from './constants'

/**
 * Calculate analytics for tasks
 */
export const calculateTaskAnalytics = (tasks) => {
  const total = tasks.length
  const completed = tasks.filter(t => t.status === TASK_STATUS.COMPLETED).length
  const inProgress = tasks.filter(t => t.status === TASK_STATUS.IN_PROGRESS).length
  const todo = tasks.filter(t => t.status === TASK_STATUS.TODO).length
  const backlog = tasks.filter(t => t.status === TASK_STATUS.BACKLOG).length
  const review = tasks.filter(t => t.status === TASK_STATUS.REVIEW).length

  const overdue = tasks.filter(t => {
    if (!t.dueDate || t.status === TASK_STATUS.COMPLETED) return false
    return new Date(t.dueDate) < new Date()
  }).length

  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

  return {
    total,
    completed,
    inProgress,
    todo,
    backlog,
    review,
    overdue,
    completionRate
  }
}

/**
 * Get task distribution by status
 */
export const getTaskDistributionByStatus = (tasks) => {
  const distribution = {
    [TASK_STATUS.BACKLOG]: 0,
    [TASK_STATUS.TODO]: 0,
    [TASK_STATUS.IN_PROGRESS]: 0,
    [TASK_STATUS.REVIEW]: 0,
    [TASK_STATUS.COMPLETED]: 0
  }

  tasks.forEach(task => {
    if (distribution[task.status] !== undefined) {
      distribution[task.status]++
    }
  })

  return Object.entries(distribution).map(([status, count]) => ({
    status,
    count
  }))
}

/**
 * Get task distribution by priority
 */
export const getTaskDistributionByPriority = (tasks) => {
  const priorities = ['critical', 'high', 'medium', 'low']
  const distribution = {}

  priorities.forEach(priority => {
    distribution[priority] = tasks.filter(t => t.priority === priority).length
  })

  return Object.entries(distribution).map(([priority, count]) => ({
    priority,
    count
  }))
}

/**
 * Get task distribution by project
 */
export const getTaskDistributionByProject = (tasks, projects) => {
  const distribution = {}

  projects.forEach(project => {
    distribution[project.id] = {
      projectName: project.name,
      count: 0,
      completed: 0
    }
  })

  tasks.forEach(task => {
    if (distribution[task.projectId]) {
      distribution[task.projectId].count++
      if (task.status === TASK_STATUS.COMPLETED) {
        distribution[task.projectId].completed++
      }
    }
  })

  return Object.values(distribution)
}

/**
 * Get tasks completed in the last N days
 */
export const getTasksCompletedByDay = (tasks, days = 7) => {
  const result = []
  const today = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    date.setHours(0, 0, 0, 0)

    const nextDate = new Date(date)
    nextDate.setDate(nextDate.getDate() + 1)

    const count = tasks.filter(task => {
      if (task.status !== TASK_STATUS.COMPLETED || !task.completedAt) return false
      const completedDate = new Date(task.completedAt)
      return completedDate >= date && completedDate < nextDate
    }).length

    result.push({
      date: date.toISOString().split('T')[0],
      count
    })
  }

  return result
}

/**
 * Get productivity score (0-100)
 */
export const getProductivityScore = (tasks) => {
  const analytics = calculateTaskAnalytics(tasks)
  
  if (analytics.total === 0) return 0

  // Factors: completion rate (50%), no overdue tasks (30%), active work (20%)
  const completionScore = analytics.completionRate * 0.5
  const overdueScore = analytics.overdue === 0 ? 30 : Math.max(0, 30 - (analytics.overdue * 5))
  const activeScore = (analytics.inProgress + analytics.review) > 0 ? 20 : 0

  return Math.min(100, Math.round(completionScore + overdueScore + activeScore))
}

/**
 * Get recent activity (last N tasks completed or updated)
 */
export const getRecentActivity = (tasks, limit = 5) => {
  return [...tasks]
    .filter(t => t.updatedAt || t.completedAt)
    .sort((a, b) => {
      const dateA = new Date(a.completedAt || a.updatedAt)
      const dateB = new Date(b.completedAt || b.updatedAt)
      return dateB - dateA
    })
    .slice(0, limit)
}
