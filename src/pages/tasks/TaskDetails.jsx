import React, { useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit, Trash2, Calendar } from 'lucide-react'
import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import SubtaskList from './components/SubtaskList'
import TaskForm from './components/TaskForm'
import { useTasks } from '../../hooks/useTasks'
import { useProjects } from '../../hooks/useProjects'
import { UIContext } from '../../context/UIContext'
import { PRIORITY_CONFIG, STATUS_CONFIG } from '../../utils/constants'
import { formatDate } from '../../utils/helpers'

const TaskDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { 
    getTask, 
    updateTask, 
    deleteTask, 
    addSubtask, 
    toggleSubtask, 
    deleteSubtask, 
    updateSubtask 
  } = useTasks()
  const { getProject } = useProjects()
  const { openModal, closeModal, showToast } = useContext(UIContext)

  const task = getTask(id)
  const project = task ? getProject(task.projectId) : null

  if (!task) {
    return (
      <PageContainer>
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Task not found</h3>
          <Button variant="primary" onClick={() => navigate('/tasks')}>
            Back to Tasks
          </Button>
        </div>
      </PageContainer>
    )
  }

  const handleEditTask = () => {
    openModal({
      title: 'Edit Task',
      size: 'lg',
      content: (
        <TaskForm
          task={task}
          onSubmit={(data) => {
            updateTask(task.id, data)
            closeModal()
            showToast('Task updated successfully', 'success')
          }}
          onCancel={closeModal}
        />
      )
    })
  }

  const handleDeleteTask = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id)
      showToast('Task deleted successfully', 'success')
      navigate('/tasks')
    }
  }

  const handleAddSubtask = (taskId, title) => {
    addSubtask(taskId, title)
    showToast('Subtask added', 'success')
  }

  const handleToggleSubtask = (subtaskId) => {
    toggleSubtask(task.id, subtaskId)
  }

  const handleDeleteSubtask = (subtaskId) => {
    deleteSubtask(task.id, subtaskId)
    showToast('Subtask deleted', 'success')
  }

  const handleUpdateSubtask = (subtaskId, updates) => {
    updateSubtask(task.id, subtaskId, updates)
  }

  return (
    <PageContainer
      actions={
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/tasks')}
            icon={<ArrowLeft size={20} />}
          >
            Back
          </Button>
          <Button 
            variant="secondary" 
            onClick={handleEditTask}
            icon={<Edit size={18} />}
          >
            Edit
          </Button>
          <Button 
            variant="danger" 
            onClick={handleDeleteTask}
            icon={<Trash2 size={18} />}
          >
            Delete
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Task Header */}
          <div className="card p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{task.title}</h1>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge className={STATUS_CONFIG[task.status].color}>
                {STATUS_CONFIG[task.status].label}
              </Badge>
              <Badge className={PRIORITY_CONFIG[task.priority].color}>
                {PRIORITY_CONFIG[task.priority].label}
              </Badge>
              {task.tags && task.tags.map((tag) => (
                <Badge key={tag} variant="default">
                  {tag}
                </Badge>
              ))}
            </div>

            {task.description && (
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700 whitespace-pre-wrap">{task.description}</p>
              </div>
            )}
          </div>

          {/* Subtasks */}
          <div className="card p-6">
            <SubtaskList
              taskId={task.id}
              subtasks={task.subtasks}
              onAdd={handleAddSubtask}
              onToggle={handleToggleSubtask}
              onDelete={handleDeleteSubtask}
              onUpdate={handleUpdateSubtask}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Project */}
          {project && (
            <div className="card p-6">
              <h3 className="font-medium text-gray-900 mb-3">Project</h3>
              <div 
                className="flex items-center gap-2 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer"
                onClick={() => navigate(`/projects/${project.id}`)}
              >
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: project.color }}
                />
                <span className="font-medium text-gray-900">{project.name}</span>
              </div>
            </div>
          )}

          {/* Dates */}
          <div className="card p-6">
            <h3 className="font-medium text-gray-900 mb-3">Dates</h3>
            <div className="space-y-3">
              {task.dueDate && (
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={16} className="text-gray-500" />
                  <div>
                    <p className="text-gray-500">Due Date</p>
                    <p className="font-medium text-gray-900">{formatDate(task.dueDate)}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm">
                <div>
                  <p className="text-gray-500">Created</p>
                  <p className="font-medium text-gray-900">{formatDate(task.createdAt)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div>
                  <p className="text-gray-500">Last Updated</p>
                  <p className="font-medium text-gray-900">{formatDate(task.updatedAt)}</p>
                </div>
              </div>
              {task.completedAt && (
                <div className="flex items-center gap-2 text-sm">
                  <div>
                    <p className="text-gray-500">Completed</p>
                    <p className="font-medium text-gray-900">{formatDate(task.completedAt)}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}

export default TaskDetails
