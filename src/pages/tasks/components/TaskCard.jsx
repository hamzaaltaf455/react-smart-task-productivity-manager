import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, MoreVertical, Edit, Trash2 } from 'lucide-react'
import Badge from '../../../components/ui/Badge'
import { useProjects } from '../../../hooks/useProjects'
import { PRIORITY_CONFIG, STATUS_CONFIG } from '../../../utils/constants'
import { formatDate, calculateSubtaskProgress } from '../../../utils/helpers'

const TaskCard = ({ task, onEdit, onDelete, isDragging }) => {
  const navigate = useNavigate()
  const { getProject } = useProjects()
  const [showMenu, setShowMenu] = React.useState(false)

  const project = getProject(task.projectId)
  const subtaskProgress = calculateSubtaskProgress(task.subtasks)

  return (
    <div 
      className={`
        card p-4 hover:shadow-md transition-all cursor-pointer
        ${isDragging ? 'opacity-50' : ''}
      `}
      onClick={() => navigate(`/tasks/${task.id}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-medium text-gray-900 flex-1 line-clamp-2">{task.title}</h3>
        
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowMenu(!showMenu)
            }}
            className="p-1 rounded hover:bg-gray-100 transition-colors"
          >
            <MoreVertical size={16} />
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
              <div className="absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onEdit(task)
                    setShowMenu(false)
                  }}
                  className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                >
                  <Edit size={14} />
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(task.id)
                    setShowMenu(false)
                  }}
                  className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>
      )}

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {task.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
              {tag}
            </span>
          ))}
          {task.tags.length > 3 && (
            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
              +{task.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Subtasks Progress */}
      {task.subtasks && task.subtasks.length > 0 && (
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
            <span>Subtasks</span>
            <span>{subtaskProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-primary-600 h-1.5 rounded-full transition-all"
              style={{ width: `${subtaskProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {project && (
            <div className="flex items-center gap-1">
              <div 
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              <span className="text-xs text-gray-500">{project.name}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Badge size="sm" className={PRIORITY_CONFIG[task.priority].color}>
            {PRIORITY_CONFIG[task.priority].label}
          </Badge>
        </div>
      </div>

      {/* Due Date */}
      {task.dueDate && (
        <div className="flex items-center gap-1 text-xs text-gray-500 mt-2 pt-2 border-t border-gray-100">
          <Calendar size={12} />
          <span>{formatDate(task.dueDate)}</span>
        </div>
      )}
    </div>
  )
}

export default TaskCard
