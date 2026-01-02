import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const ProductivityStats = ({ analytics, productivityScore }) => {
  const stats = [
    {
      label: 'Total Tasks',
      value: analytics.total,
      icon: Minus,
      color: 'text-gray-600',
      bg: 'bg-gray-100'
    },
    {
      label: 'In Progress',
      value: analytics.inProgress,
      icon: TrendingUp,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      label: 'Completed',
      value: analytics.completed,
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      label: 'Overdue',
      value: analytics.overdue,
      icon: TrendingDown,
      color: 'text-red-600',
      bg: 'bg-red-100'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((stat, index) => (
        <div key={index} className="card p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">{stat.label}</p>
            <div className={`p-2 rounded-lg ${stat.bg}`}>
              <stat.icon size={20} className={stat.color} />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          {stat.label === 'Total Tasks' && (
            <p className="text-sm text-gray-500 mt-1">
              {analytics.completionRate}% completion rate
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

export default ProductivityStats
