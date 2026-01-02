import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, CheckCircle, AlertCircle } from 'lucide-react'
import Badge from '../../../components/ui/Badge'
import { getRecentActivity } from '../../../utils/analytics'
import { STATUS_CONFIG, TASK_STATUS } from '../../../utils/constants'
import { formatDate } from '../../../utils/helpers'
import { useProjects } from '../../../hooks/useProjects'

const RecentActivity = ({ tasks }) => {
  const navigate = useNavigate()
  const { getProject } = useProjects()
  const recentTasks = getRecentActivity(tasks, 10)

  const getActivityIcon = (task) => {
    if (task.status === TASK_STATUS.COMPLETED) {
      return <CheckCircle size={16} className="text-green-600" />
    }
    return <Clock size={16} className="text-blue-600" />
  }

  const getActivityText = (task) => {
    if (task.status === TASK_STATUS.COMPLETED && task.completedAt) {
      return 'completed'
    }
    return 'updated'
  }

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      
      {recentTasks.length === 0 ? (
        <div className="text-center py-8">
          <AlertCircle size={48} className="mx-auto text-gray-300 mb-2" />
          <p className="text-gray-500">No recent activity</p>
        </div>
      ) : (
        <div className="space-y-3">
          {recentTasks.map((task) => {
            const project = getProject(task.projectId)
            const activityDate = task.completedAt || task.updatedAt
            
            return (
              <div 
                key={task.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => navigate(`/tasks/${task.id}`)}
              >
                <div className="mt-0.5">
                  {getActivityIcon(task)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {task.title}
                  </p>
                  <p className="text-sm text-gray-600">
                    {getActivityText(task)} {formatDate(activityDate, 'MMM dd, yyyy')}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge size="sm" className={STATUS_CONFIG[task.status].color}>
                      {STATUS_CONFIG[task.status].label}
                    </Badge>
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
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default RecentActivity
