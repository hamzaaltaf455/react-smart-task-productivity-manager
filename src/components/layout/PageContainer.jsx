import React, { useContext } from 'react'
import { UIContext } from '../../context/UIContext'

const PageContainer = ({ children, title, subtitle, actions }) => {
  const { sidebarCollapsed } = useContext(UIContext)

  return (
    <div 
      className={`
        min-h-screen pt-16 transition-all duration-300
        ${sidebarCollapsed ? 'ml-16' : 'ml-64'}
      `}
    >
      <div className="p-6">
        {/* Page Header */}
        {(title || actions) && (
          <div className="mb-6 flex items-start justify-between">
            <div>
              {title && <h1 className="text-2xl font-bold text-gray-900">{title}</h1>}
              {subtitle && <p className="mt-1 text-gray-600">{subtitle}</p>}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
        )}

        {/* Page Content */}
        <div>{children}</div>
      </div>
    </div>
  )
}

export default PageContainer
