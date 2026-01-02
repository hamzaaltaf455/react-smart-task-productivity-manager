import React from 'react'
import { useNavigate } from 'react-router-dom'
import { MoreVertical, Trash2, Edit } from 'lucide-react'
import { useTasks } from '../../../hooks/useTasks'
import { calculateTaskAnalytics } from '../../../utils/analytics'

const ProjectCard = ({ project, onEdit, onDelete }) => {
  const navigate = useNavigate()
  const { tasks } = useTasks()
  const [showMenu, setShowMenu] = React.useState(false)

  const projectTasks = tasks.filter(t => t.projectId === project.id)
  const analytics = calculateTaskAnalytics(projectTasks)

  return (
    <div 
      className="card p-6 hover:shadow-md transition-shadow cursor-pointer group"
      onClick={() => navigate(`/projects/${project.id}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div 
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: project.color }}
          />
          <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
        </div>
        
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowMenu(!showMenu)
            }}
            className="p-1 rounded hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <MoreVertical size={18} />
          </button>
          
          {showMenu && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={(e) => {
                  e.stopPropagation()
                  setShowMenu(false)
                }}
              />
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onEdit(project)
                    setShowMenu(false)
                  }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                >
                  <Edit size={16} />
                  Edit Project
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(project.id)
                    setShowMenu(false)
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <Trash2 size={16} />
                  Delete Project
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Description */}
      {project.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-500">Total Tasks</p>
          <p className="text-xl font-semibold text-gray-900">{analytics.total}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Completed</p>
          <p className="text-xl font-semibold text-green-600">{analytics.completed}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Completion</p>
          <p className="text-xl font-semibold text-primary-600">{analytics.completionRate}%</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-600 h-2 rounded-full transition-all"
            style={{ width: `${analytics.completionRate}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
