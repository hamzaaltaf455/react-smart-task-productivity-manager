import { generateId } from '../utils/helpers'
import { PROJECT_COLORS } from '../utils/constants'

export const initialProjects = [
  {
    id: generateId(),
    name: 'Website Redesign',
    description: 'Complete overhaul of company website with modern design',
    color: PROJECT_COLORS[0].value,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: generateId(),
    name: 'Mobile App Development',
    description: 'Build cross-platform mobile application',
    color: PROJECT_COLORS[1].value,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: generateId(),
    name: 'Marketing Campaign',
    description: 'Q1 2024 marketing initiatives and campaigns',
    color: PROJECT_COLORS[4].value,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]
