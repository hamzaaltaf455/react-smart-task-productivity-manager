import React, { useState, useContext } from 'react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, format, isSameMonth, isSameDay, isToday } from 'date-fns'
import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import TaskForm from '../tasks/components/TaskForm'
import { useTasks } from '../../hooks/useTasks'
import { useProjects } from '../../hooks/useProjects'
import { UIContext } from '../../context/UIContext'
import { getTasksForDate } from '../../utils/helpers'
import { PRIORITY_CONFIG } from '../../utils/constants'

const CalendarView = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const { tasks, createTask } = useTasks()
  const { getProject } = useProjects()
  const { openModal, closeModal, showToast } = useContext(UIContext)

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(monthStart)
  const startDate = startOfWeek(monthStart)
  const endDate = endOfWeek(monthEnd)

  const handlePrevMonth = () => {
    setCurrentMonth(prevMonth => new Date(prevMonth.getFullYear(), prevMonth.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(prevMonth => new Date(prevMonth.getFullYear(), prevMonth.getMonth() + 1, 1))
  }

  const handleCreateTask = (date = null) => {
    openModal({
      title: 'Create New Task',
      size: 'lg',
      content: (
        <TaskForm
          onSubmit={(data) => {
            createTask(date ? { ...data, dueDate: date.toISOString() } : data)
            closeModal()
            showToast('Task created successfully', 'success')
          }}
          onCancel={closeModal}
        />
      )
    })
  }

  // Generate calendar days
  const days = []
  let day = startDate
  while (day <= endDate) {
    days.push(day)
    day = addDays(day, 1)
  }

  const selectedDateTasks = getTasksForDate(tasks, selectedDate)

  return (
    <PageContainer
      title="Calendar"
      subtitle="View tasks by due date"
      actions={
        <Button 
          variant="primary" 
          onClick={() => handleCreateTask()}
          icon={<Plus size={20} />}
        >
          New Task
        </Button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 card p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={handlePrevMonth}>
                <ChevronLeft size={18} />
              </Button>
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={() => {
                  setCurrentMonth(new Date())
                  setSelectedDate(new Date())
                }}
              >
                Today
              </Button>
              <Button variant="secondary" size="sm" onClick={handleNextMonth}>
                <ChevronRight size={18} />
              </Button>
            </div>
          </div>

          {/* Day Names */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => {
              const dayTasks = getTasksForDate(tasks, day)
              const isCurrentMonth = isSameMonth(day, monthStart)
              const isSelected = isSameDay(day, selectedDate)
              const isCurrentDay = isToday(day)

              return (
                <div
                  key={index}
                  onClick={() => setSelectedDate(day)}
                  className={`
                    min-h-[100px] p-2 rounded-lg border transition-all cursor-pointer
                    ${isCurrentMonth ? 'bg-white' : 'bg-gray-50'}
                    ${isSelected ? 'border-primary-500 ring-2 ring-primary-200' : 'border-gray-200'}
                    ${!isCurrentMonth ? 'text-gray-400' : ''}
                    hover:border-primary-300
                  `}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span 
                      className={`
                        text-sm font-medium
                        ${isCurrentDay ? 'bg-primary-600 text-white w-6 h-6 rounded-full flex items-center justify-center' : ''}
                      `}
                    >
                      {format(day, 'd')}
                    </span>
                    {dayTasks.length > 0 && (
                      <span className="text-xs bg-primary-100 text-primary-700 px-1.5 py-0.5 rounded-full">
                        {dayTasks.length}
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-1">
                    {dayTasks.slice(0, 2).map(task => (
                      <div 
                        key={task.id}
                        className="text-xs p-1 rounded bg-primary-50 text-primary-700 truncate"
                        title={task.title}
                      >
                        {task.title}
                      </div>
                    ))}
                    {dayTasks.length > 2 && (
                      <div className="text-xs text-gray-500">
                        +{dayTasks.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Selected Date Tasks */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {format(selectedDate, 'MMMM d, yyyy')}
            </h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => handleCreateTask(selectedDate)}
            >
              <Plus size={18} />
            </Button>
          </div>

          {selectedDateTasks.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No tasks for this date</p>
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => handleCreateTask(selectedDate)}
              >
                Add Task
              </Button>
            </div>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar">
              {selectedDateTasks.map(task => {
                const project = getProject(task.projectId)
                return (
                  <div 
                    key={task.id}
                    className="p-3 rounded-lg border border-gray-200 hover:border-primary-300 cursor-pointer transition-colors"
                    onClick={() => window.location.href = `/tasks/${task.id}`}
                  >
                    <h4 className="font-medium text-gray-900 mb-1">{task.title}</h4>
                    {task.description && (
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                        {task.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge size="sm" className={PRIORITY_CONFIG[task.priority].color}>
                        {PRIORITY_CONFIG[task.priority].label}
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
                )
              })}
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  )
}

export default CalendarView
