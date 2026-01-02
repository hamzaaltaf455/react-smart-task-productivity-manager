import { generateId } from '../utils/helpers'
import { TASK_STATUS, PRIORITY } from '../utils/constants'
import { initialProjects } from './initialProjects'

const today = new Date()
const tomorrow = new Date(today)
tomorrow.setDate(tomorrow.getDate() + 1)
const nextWeek = new Date(today)
nextWeek.setDate(nextWeek.getDate() + 7)
const lastWeek = new Date(today)
lastWeek.setDate(lastWeek.getDate() - 7)

export const initialTasks = [
  {
    id: generateId(),
    title: 'Design homepage mockup',
    description: 'Create high-fidelity mockups for the new homepage design',
    projectId: initialProjects[0].id,
    status: TASK_STATUS.COMPLETED,
    priority: PRIORITY.HIGH,
    dueDate: lastWeek.toISOString(),
    tags: ['design', 'ui'],
    subtasks: [
      { id: generateId(), title: 'Research competitor websites', completed: true },
      { id: generateId(), title: 'Create wireframes', completed: true },
      { id: generateId(), title: 'Design high-fidelity mockup', completed: true }
    ],
    createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: lastWeek.toISOString(),
    completedAt: lastWeek.toISOString()
  },
  {
    id: generateId(),
    title: 'Implement responsive navigation',
    description: 'Build mobile-friendly navigation with hamburger menu',
    projectId: initialProjects[0].id,
    status: TASK_STATUS.IN_PROGRESS,
    priority: PRIORITY.HIGH,
    dueDate: tomorrow.toISOString(),
    tags: ['development', 'frontend'],
    subtasks: [
      { id: generateId(), title: 'Create navigation component', completed: true },
      { id: generateId(), title: 'Add mobile menu', completed: true },
      { id: generateId(), title: 'Test on different devices', completed: false }
    ],
    createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: today.toISOString()
  },
  {
    id: generateId(),
    title: 'Set up authentication flow',
    description: 'Implement user login, registration, and password reset',
    projectId: initialProjects[1].id,
    status: TASK_STATUS.REVIEW,
    priority: PRIORITY.CRITICAL,
    dueDate: today.toISOString(),
    tags: ['development', 'backend', 'security'],
    subtasks: [
      { id: generateId(), title: 'Create login screen', completed: true },
      { id: generateId(), title: 'Create registration screen', completed: true },
      { id: generateId(), title: 'Implement forgot password', completed: true },
      { id: generateId(), title: 'Add biometric authentication', completed: false }
    ],
    createdAt: new Date(today.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: today.toISOString()
  },
  {
    id: generateId(),
    title: 'Design app icon and splash screen',
    description: 'Create brand assets for mobile application',
    projectId: initialProjects[1].id,
    status: TASK_STATUS.TODO,
    priority: PRIORITY.MEDIUM,
    dueDate: nextWeek.toISOString(),
    tags: ['design', 'branding'],
    subtasks: [
      { id: generateId(), title: 'Sketch icon concepts', completed: false },
      { id: generateId(), title: 'Design final icon', completed: false },
      { id: generateId(), title: 'Create splash screen', completed: false }
    ],
    createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: generateId(),
    title: 'Write blog post for launch',
    description: 'Create engaging content for product launch announcement',
    projectId: initialProjects[2].id,
    status: TASK_STATUS.BACKLOG,
    priority: PRIORITY.LOW,
    dueDate: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ['content', 'marketing'],
    subtasks: [],
    createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: generateId(),
    title: 'Create social media graphics',
    description: 'Design promotional graphics for all social platforms',
    projectId: initialProjects[2].id,
    status: TASK_STATUS.TODO,
    priority: PRIORITY.MEDIUM,
    dueDate: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ['design', 'marketing', 'social'],
    subtasks: [
      { id: generateId(), title: 'Design Instagram posts', completed: false },
      { id: generateId(), title: 'Design Twitter/X headers', completed: false },
      { id: generateId(), title: 'Design LinkedIn banners', completed: false }
    ],
    createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: generateId(),
    title: 'Set up analytics tracking',
    description: 'Implement Google Analytics and custom event tracking',
    projectId: initialProjects[0].id,
    status: TASK_STATUS.BACKLOG,
    priority: PRIORITY.MEDIUM,
    dueDate: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ['development', 'analytics'],
    subtasks: [],
    createdAt: today.toISOString(),
    updatedAt: today.toISOString()
  },
  {
    id: generateId(),
    title: 'Conduct user testing',
    description: 'Run usability tests with 10 target users',
    projectId: initialProjects[1].id,
    status: TASK_STATUS.TODO,
    priority: PRIORITY.HIGH,
    dueDate: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    tags: ['research', 'ux'],
    subtasks: [
      { id: generateId(), title: 'Recruit test participants', completed: false },
      { id: generateId(), title: 'Prepare test scenarios', completed: false },
      { id: generateId(), title: 'Conduct testing sessions', completed: false },
      { id: generateId(), title: 'Analyze results', completed: false }
    ],
    createdAt: today.toISOString(),
    updatedAt: today.toISOString()
  }
]
