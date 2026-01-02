// Task Status Constants
export const TASK_STATUS = {
  BACKLOG: 'backlog',
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  REVIEW: 'review',
  COMPLETED: 'completed'
}

// Task Priority Levels
export const PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
}

// Priority Labels and Colors
export const PRIORITY_CONFIG = {
  [PRIORITY.LOW]: {
    label: 'Low',
    color: 'bg-blue-100 text-blue-800',
    borderColor: 'border-blue-200'
  },
  [PRIORITY.MEDIUM]: {
    label: 'Medium',
    color: 'bg-yellow-100 text-yellow-800',
    borderColor: 'border-yellow-200'
  },
  [PRIORITY.HIGH]: {
    label: 'High',
    color: 'bg-orange-100 text-orange-800',
    borderColor: 'border-orange-200'
  },
  [PRIORITY.CRITICAL]: {
    label: 'Critical',
    color: 'bg-red-100 text-red-800',
    borderColor: 'border-red-200'
  }
}

// Status Configuration
export const STATUS_CONFIG = {
  [TASK_STATUS.BACKLOG]: {
    label: 'Backlog',
    color: 'bg-gray-100 text-gray-800'
  },
  [TASK_STATUS.TODO]: {
    label: 'To Do',
    color: 'bg-purple-100 text-purple-800'
  },
  [TASK_STATUS.IN_PROGRESS]: {
    label: 'In Progress',
    color: 'bg-blue-100 text-blue-800'
  },
  [TASK_STATUS.REVIEW]: {
    label: 'Review',
    color: 'bg-yellow-100 text-yellow-800'
  },
  [TASK_STATUS.COMPLETED]: {
    label: 'Completed',
    color: 'bg-green-100 text-green-800'
  }
}

// Kanban Columns
export const KANBAN_COLUMNS = [
  { id: TASK_STATUS.BACKLOG, title: 'Backlog' },
  { id: TASK_STATUS.TODO, title: 'To Do' },
  { id: TASK_STATUS.IN_PROGRESS, title: 'In Progress' },
  { id: TASK_STATUS.REVIEW, title: 'Review' },
  { id: TASK_STATUS.COMPLETED, title: 'Completed' }
]

// Project Colors
export const PROJECT_COLORS = [
  { name: 'Blue', value: '#3B82F6', bg: 'bg-blue-500' },
  { name: 'Purple', value: '#8B5CF6', bg: 'bg-purple-500' },
  { name: 'Pink', value: '#EC4899', bg: 'bg-pink-500' },
  { name: 'Red', value: '#EF4444', bg: 'bg-red-500' },
  { name: 'Orange', value: '#F97316', bg: 'bg-orange-500' },
  { name: 'Yellow', value: '#EAB308', bg: 'bg-yellow-500' },
  { name: 'Green', value: '#10B981', bg: 'bg-green-500' },
  { name: 'Teal', value: '#14B8A6', bg: 'bg-teal-500' },
  { name: 'Cyan', value: '#06B6D4', bg: 'bg-cyan-500' },
  { name: 'Indigo', value: '#6366F1', bg: 'bg-indigo-500' }
]

// View Types
export const VIEW_TYPES = {
  KANBAN: 'kanban',
  LIST: 'list',
  CALENDAR: 'calendar'
}

// Local Storage Keys
export const STORAGE_KEYS = {
  PROJECTS: 'smart_task_projects',
  TASKS: 'smart_task_tasks',
  SETTINGS: 'smart_task_settings'
}

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  DISPLAY_WITH_TIME: 'MMM dd, yyyy HH:mm',
  ISO: 'yyyy-MM-dd'
}
