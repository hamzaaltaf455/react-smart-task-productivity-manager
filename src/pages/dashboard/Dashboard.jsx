import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, TrendingUp } from 'lucide-react'
import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/ui/Button'
import ProductivityStats from './components/ProductivityStats'
import TaskChart from './components/TaskChart'
import RecentActivity from './components/RecentActivity'
import TaskForm from '../tasks/components/TaskForm'
import { useTasks } from '../../hooks/useTasks'
import { useProjects } from '../../hooks/useProjects'
import { UIContext } from '../../context/UIContext'
import { calculateTaskAnalytics, getProductivityScore } from '../../utils/analytics'

const Dashboard = () => {
  const navigate = useNavigate()
  const { tasks, createTask } = useTasks()
  const { projects } = useProjects()
  const { openModal, closeModal, showToast } = useContext(UIContext)

  const analytics = calculateTaskAnalytics(tasks)
  const productivityScore = getProductivityScore(tasks)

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

  return (
    <PageContainer
      title="Dashboard"
      subtitle="Track your productivity and manage your tasks"
      actions={
        <Button 
          variant="primary" 
          onClick={handleCreateTask}
          icon={<Plus size={20} />}
        >
          New Task
        </Button>
      }
    >
      {/* Welcome Section */}
      <div className="card p-6 mb-6 bg-gradient-to-r from-primary-500 to-primary-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Welcome back! 👋</h2>
            <p className="text-primary-100">
              You have {analytics.inProgress} tasks in progress and {analytics.completed} completed.
            </p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-1">{productivityScore}</div>
            <div className="text-sm text-primary-100 flex items-center gap-1">
              <TrendingUp size={16} />
              Productivity Score
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <ProductivityStats analytics={analytics} productivityScore={productivityScore} />

      {/* Charts */}
      <TaskChart tasks={tasks} />

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <RecentActivity tasks={tasks} />

        {/* Quick Actions & Projects */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                onClick={handleCreateTask}
                className="justify-start"
              >
                <Plus size={18} className="mr-2" />
                New Task
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate('/tasks')}
                className="justify-start"
              >
                Kanban Board
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate('/projects')}
                className="justify-start"
              >
                View Projects
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate('/calendar')}
                className="justify-start"
              >
                Calendar View
              </Button>
            </div>
          </div>

          {/* Projects Overview */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Projects</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate('/projects')}
              >
                View All
              </Button>
            </div>
            
            {projects.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No projects yet</p>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => navigate('/projects')}
                >
                  Create Project
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {projects.slice(0, 5).map((project) => {
                  const projectTasks = tasks.filter(t => t.projectId === project.id)
                  const completed = projectTasks.filter(t => t.status === 'completed').length
                  const total = projectTasks.length
                  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

                  return (
                    <div 
                      key={project.id}
                      className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => navigate(`/projects/${project.id}`)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: project.color }}
                          />
                          <span className="font-medium text-gray-900">{project.name}</span>
                        </div>
                        <span className="text-sm text-gray-500">{completed}/{total}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-primary-600 h-1.5 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageContainer>
  )
}

export default Dashboard
