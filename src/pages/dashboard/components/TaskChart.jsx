import React from 'react'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { 
  getTaskDistributionByStatus, 
  getTaskDistributionByPriority,
  getTasksCompletedByDay
} from '../../../utils/analytics'
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../../../utils/constants'

const TaskChart = ({ tasks }) => {
  const statusDistribution = getTaskDistributionByStatus(tasks)
  const priorityDistribution = getTaskDistributionByPriority(tasks)
  const completionTrend = getTasksCompletedByDay(tasks, 7)

  const statusColors = {
    backlog: '#9CA3AF',
    todo: '#A78BFA',
    in_progress: '#60A5FA',
    review: '#FBBF24',
    completed: '#34D399'
  }

  const priorityColors = {
    critical: '#EF4444',
    high: '#F97316',
    medium: '#EAB308',
    low: '#60A5FA'
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      {/* Status Distribution */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tasks by Status</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusDistribution}
              dataKey="count"
              nameKey="status"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label={({ status, count }) => `${STATUS_CONFIG[status]?.label}: ${count}`}
            >
              {statusDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={statusColors[entry.status]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Priority Distribution */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tasks by Priority</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={priorityDistribution}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="priority" 
              tickFormatter={(value) => PRIORITY_CONFIG[value]?.label || value}
            />
            <YAxis />
            <Tooltip 
              labelFormatter={(value) => PRIORITY_CONFIG[value]?.label || value}
            />
            <Bar dataKey="count" fill="#0ea5e9" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Completion Trend */}
      <div className="card p-6 lg:col-span-2">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tasks Completed (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={completionTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date"
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
              }}
            />
            <YAxis />
            <Tooltip 
              labelFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  month: 'long', 
                  day: 'numeric' 
                })
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="count" 
              stroke="#0ea5e9" 
              strokeWidth={2}
              name="Tasks Completed"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TaskChart
