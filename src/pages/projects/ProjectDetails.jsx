import React, { useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, Edit, Trash2 } from 'lucide-react'
import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import ProjectForm from './components/ProjectForm'
import { useProjects } from '../../hooks/useProjects'
import { useTasks } from '../../hooks/useTasks'
import { UIContext } from '../../context/UIContext'
import { calculateTaskAnalytics } from '../../utils/analytics'
import { PRIORITY_CONFIG, STATUS_CONFIG } from '../../utils/constants'
import { formatDate } from '../../utils/helpers'

const ProjectDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProject, updateProject, deleteProject } = useProjects()
  const { tasks } = useTasks()
  const { openModal, closeModal, showToast } = useContext(UIContext)

  const project = getProject(id)
  const projectTasks = tasks.filter(t => t.projectId === id)
  const analytics = calculateTaskAnalytics(projectTasks)

  if (!project) {
    return (
      <PageContainer>
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Project not found</h3>
          <Button variant="primary" onClick={() => navigate('/projects')}>
            Back to Projects
          </Button>
        </div>
      </PageContainer>
    )
  }

  const handleEditProject = () => {
    openModal({
      title: 'Edit Project',
      size: 'md',
      content: (
        <ProjectForm
          project={project}
          onSubmit={(data) => {
            updateProject(project.id, data)
            closeModal()
            showToast('Project updated successfully', 'success')
          }}
          onCancel={closeModal}
        />
      )
    })
  }

  const handleDeleteProject = () => {
    if (window.confirm('Are you sure you want to delete this project? All tasks will remain but will be unassigned.')) {
      deleteProject(project.id)
      showToast('Project deleted successfully', 'success')
      navigate('/projects')
    }
  }

  return (
    <PageContainer
      actions={
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/projects')}
            icon={<ArrowLeft size={20} />}
          >
            Back
          </Button>
          <Button 
            variant="secondary" 
            onClick={handleEditProject}
            icon={<Edit size={18} />}
          >
            Edit
          </Button>
          <Button 
            variant="danger" 
            onClick={handleDeleteProject}
            icon={<Trash2 size={18} />}
          >
            Delete
          </Button>
        </div>
      }
    >
      {/* Project Header */}
      <div className="card p-6 mb-6">
        <div className="flex items-start gap-4">
          <div 
            className="w-12 h-12 rounded-lg flex-shrink-0"
            style={{ backgroundColor: project.color }}
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
            {project.description && (
              <p className="text-gray-600">{project.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-sm text-gray-500 mb-1">Total Tasks</p>
          <p className="text-2xl font-bold text-gray-900">{analytics.total}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-gray-500 mb-1">Completed</p>
          <p className="text-2xl font-bold text-green-600">{analytics.completed}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-gray-500 mb-1">In Progress</p>
          <p className="text-2xl font-bold text-blue-600">{analytics.inProgress}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-gray-500 mb-1">Completion Rate</p>
          <p className="text-2xl font-bold text-primary-600">{analytics.completionRate}%</p>
        </div>
      </div>

      {/* Tasks List */}
      <div className="card">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Tasks</h2>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => navigate('/tasks')}
            icon={<Plus size={18} />}
          >
            Add Task
          </Button>
        </div>
        
        {projectTasks.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-500">No tasks in this project yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {projectTasks.map((task) => (
              <div 
                key={task.id}
                className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => navigate(`/tasks/${task.id}`)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{task.title}</h3>
                    {task.description && (
                      <p className="text-sm text-gray-600 line-clamp-1 mb-2">{task.description}</p>
                    )}
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge className={STATUS_CONFIG[task.status].color}>
                        {STATUS_CONFIG[task.status].label}
                      </Badge>
                      <Badge className={PRIORITY_CONFIG[task.priority].color}>
                        {PRIORITY_CONFIG[task.priority].label}
                      </Badge>
                      {task.dueDate && (
                        <span className="text-xs text-gray-500">
                          Due: {formatDate(task.dueDate)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageContainer>
  )
}

export default ProjectDetails
