import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, ListTodo } from 'lucide-react'
import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import TaskFilters from './components/TaskFilters'
import TaskForm from './components/TaskForm'
import { useTasks } from '../../hooks/useTasks'
import { useProjects } from '../../hooks/useProjects'
import { useFilters } from '../../hooks/useFilters'
import { UIContext } from '../../context/UIContext'
import { PRIORITY_CONFIG, STATUS_CONFIG } from '../../utils/constants'
import { formatDate } from '../../utils/helpers'

const TaskList = () => {
  const navigate = useNavigate()
  const { tasks, createTask, updateTask, deleteTask } = useTasks()
  const { getProject } = useProjects()
  const { openModal, closeModal, showToast } = useContext(UIContext)
  
  const {
    filteredTasks,
    searchQuery,
    selectedProject,
    selectedPriority,
    selectedStatus,
    setSearchQuery,
    setSelectedProject,
    setSelectedPriority,
    setSelectedStatus,
    resetFilters,
    hasActiveFilters
  } = useFilters(tasks)

  const handleCreateTask = () => {
    openModal({
      title: 'Create New Task',
      size: 'lg',
      content: (
        <TaskForm
          onSubmit={(data) => {
            createTask(data)
            closeModal()
            showToast('Task created successfully', 'success')
          }}
          onCancel={closeModal}
        />
      )
    })
  }

  const handleEditTask = (task) => {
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

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(taskId)
      showToast('Task deleted successfully', 'success')
    }
  }

  const handleFilterChange = (key, value) => {
    switch (key) {
      case 'searchQuery':
        setSearchQuery(value)
        break
      case 'selectedProject':
        setSelectedProject(value)
        break
      case 'selectedPriority':
        setSelectedPriority(value)
        break
      case 'selectedStatus':
        setSelectedStatus(value)
        break
    }
  }

  return (
    <PageContainer
      title="Tasks"
      subtitle="View and manage all your tasks"
      actions={
        <div className="flex gap-2">
          <Button 
            variant="secondary" 
            onClick={() => navigate('/tasks')}
          >
            Kanban View
          </Button>
          <Button 
            variant="primary" 
            onClick={handleCreateTask}
            icon={<Plus size={20} />}
          >
            New Task
          </Button>
        </div>
      }
    >
      <TaskFilters
        filters={{ searchQuery, selectedProject, selectedPriority, selectedStatus }}
        onFilterChange={handleFilterChange}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {filteredTasks.length === 0 ? (
        <div className="card p-12 text-center">
          <ListTodo size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {hasActiveFilters ? 'No tasks match your filters' : 'No tasks yet'}
          </h3>
          <p className="text-gray-600 mb-6">
            {hasActiveFilters 
              ? 'Try adjusting your filters' 
              : 'Get started by creating your first task'
            }
          </p>
          {!hasActiveFilters && (
            <Button variant="primary" onClick={handleCreateTask}>
              Create Task
            </Button>
          )}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Task
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Project
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTasks.map((task) => {
                  const project = getProject(task.projectId)
                  return (
                    <tr 
                      key={task.id}
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => navigate(`/tasks/${task.id}`)}
                    >
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{task.title}</div>
                          {task.description && (
                            <div className="text-sm text-gray-500 line-clamp-1">
                              {task.description}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {project && (
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: project.color }}
                            />
                            <span className="text-sm text-gray-700">{project.name}</span>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <Badge size="sm" className={STATUS_CONFIG[task.status].color}>
                          {STATUS_CONFIG[task.status].label}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge size="sm" className={PRIORITY_CONFIG[task.priority].color}>
                          {PRIORITY_CONFIG[task.priority].label}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-700">
                          {task.dueDate ? formatDate(task.dueDate) : '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleEditTask(task)}
                          >
                            Edit
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteTask(task.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </PageContainer>
  )
}

export default TaskList
