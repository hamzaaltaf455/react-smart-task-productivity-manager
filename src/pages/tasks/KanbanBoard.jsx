import React, { useContext } from 'react'
import { Plus, List } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/ui/Button'
import TaskCard from './components/TaskCard'
import TaskForm from './components/TaskForm'
import TaskFilters from './components/TaskFilters'
import { useTasks } from '../../hooks/useTasks'
import { useFilters } from '../../hooks/useFilters'
import { UIContext } from '../../context/UIContext'
import { KANBAN_COLUMNS, TASK_STATUS } from '../../utils/constants'

// Sortable Task Card wrapper
const SortableTaskCard = ({ task, onEdit, onDelete }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard task={task} onEdit={onEdit} onDelete={onDelete} isDragging={isDragging} />
    </div>
  )
}

// Kanban Column Component
const KanbanColumn = ({ column, tasks, onEdit, onDelete }) => {
  return (
    <div className="bg-gray-100 rounded-lg p-4 min-w-[300px]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">{column.title}</h3>
        <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>
      
      <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3 min-h-[200px]">
          {tasks.map((task) => (
            <SortableTaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  )
}

const KanbanBoard = () => {
  const navigate = useNavigate()
  const { tasks, createTask, updateTask, deleteTask } = useTasks()
  const { openModal, closeModal, showToast } = useContext(UIContext)
  const [activeId, setActiveId] = React.useState(null)

  const {
    filteredTasks,
    searchQuery,
    selectedProject,
    selectedPriority,
    setSearchQuery,
    setSelectedProject,
    setSelectedPriority,
    resetFilters,
    hasActiveFilters
  } = useFilters(tasks)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragStart = (event) => {
    setActiveId(event.active.id)
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    setActiveId(null)

    if (!over) return

    const activeTask = tasks.find(t => t.id === active.id)
    const overColumn = KANBAN_COLUMNS.find(col => 
      filteredTasks.filter(t => t.status === col.id).some(t => t.id === over.id)
    )

    if (overColumn && activeTask.status !== overColumn.id) {
      updateTask(activeTask.id, { status: overColumn.id })
      showToast(`Task moved to ${overColumn.title}`, 'success')
    }
  }

  const handleDragOver = (event) => {
    const { active, over } = event
    
    if (!over) return

    const activeTask = tasks.find(t => t.id === active.id)
    const overTask = tasks.find(t => t.id === over.id)

    if (!activeTask || !overTask) return

    if (activeTask.status !== overTask.status) {
      updateTask(activeTask.id, { status: overTask.status })
    }
  }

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
    }
  }

  const activeTask = activeId ? tasks.find(t => t.id === activeId) : null

  return (
    <PageContainer
      title="Kanban Board"
      subtitle="Drag and drop tasks to update their status"
      actions={
        <div className="flex gap-2">
          <Button 
            variant="secondary" 
            onClick={() => navigate('/tasks/list')}
            icon={<List size={20} />}
          >
            List View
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
        filters={{ searchQuery, selectedProject, selectedPriority, selectedStatus: 'all' }}
        onFilterChange={handleFilterChange}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
      >
        <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
          {KANBAN_COLUMNS.map((column) => {
            const columnTasks = filteredTasks.filter(t => t.status === column.id)
            return (
              <KanbanColumn
                key={column.id}
                column={column}
                tasks={columnTasks}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            )
          })}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className="rotate-3 opacity-80">
              <TaskCard task={activeTask} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </PageContainer>
  )
}

export default KanbanBoard
