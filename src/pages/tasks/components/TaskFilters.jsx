import React from 'react'
import Select from '../../../components/ui/Select'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'
import { Search, X } from 'lucide-react'
import { useProjects } from '../../../hooks/useProjects'
import { PRIORITY, TASK_STATUS } from '../../../utils/constants'

const TaskFilters = ({ filters, onFilterChange, onReset, hasActiveFilters }) => {
  const { projects } = useProjects()

  return (
    <div className="card p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search */}
        <div className="lg:col-span-2">
          <Input
            placeholder="Search tasks..."
            value={filters.searchQuery}
            onChange={(e) => onFilterChange('searchQuery', e.target.value)}
            icon={<Search size={18} className="text-gray-400" />}
          />
        </div>

        {/* Project Filter */}
        <Select
          value={filters.selectedProject}
          onChange={(e) => onFilterChange('selectedProject', e.target.value)}
          options={[
            { value: 'all', label: 'All Projects' },
            ...projects.map(p => ({ value: p.id, label: p.name }))
          ]}
        />

        {/* Priority Filter */}
        <Select
          value={filters.selectedPriority}
          onChange={(e) => onFilterChange('selectedPriority', e.target.value)}
          options={[
            { value: 'all', label: 'All Priorities' },
            { value: PRIORITY.CRITICAL, label: 'Critical' },
            { value: PRIORITY.HIGH, label: 'High' },
            { value: PRIORITY.MEDIUM, label: 'Medium' },
            { value: PRIORITY.LOW, label: 'Low' }
          ]}
        />

        {/* Status Filter */}
        <Select
          value={filters.selectedStatus}
          onChange={(e) => onFilterChange('selectedStatus', e.target.value)}
          options={[
            { value: 'all', label: 'All Statuses' },
            { value: TASK_STATUS.BACKLOG, label: 'Backlog' },
            { value: TASK_STATUS.TODO, label: 'To Do' },
            { value: TASK_STATUS.IN_PROGRESS, label: 'In Progress' },
            { value: TASK_STATUS.REVIEW, label: 'Review' },
            { value: TASK_STATUS.COMPLETED, label: 'Completed' }
          ]}
        />
      </div>

      {hasActiveFilters && (
        <div className="mt-4 flex justify-end">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onReset}
            icon={<X size={16} />}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}

export default TaskFilters
