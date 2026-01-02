import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FolderKanban, 
  ListTodo, 
  Calendar, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { UIContext } from '../../context/UIContext'
import { useProjects } from '../../hooks/useProjects'

const Sidebar = () => {
  const { sidebarCollapsed, toggleSidebar } = useContext(UIContext)
  const { projects } = useProjects()

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Projects', path: '/projects', icon: FolderKanban },
    { name: 'Tasks', path: '/tasks', icon: ListTodo },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
    { name: 'Settings', path: '/settings', icon: Settings }
  ]

  return (
    <aside 
      className={`
        fixed left-0 top-0 h-full bg-white border-r border-gray-200 
        transition-all duration-300 z-30
        ${sidebarCollapsed ? 'w-16' : 'w-64'}
      `}
    >
      {/* Logo & Toggle */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        {!sidebarCollapsed && (
          <h1 className="text-xl font-bold text-primary-600">TaskFlow</h1>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
              ${isActive 
                ? 'bg-primary-50 text-primary-600 font-medium' 
                : 'text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <item.icon size={20} />
            {!sidebarCollapsed && <span>{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Projects List */}
      {!sidebarCollapsed && projects.length > 0 && (
        <div className="px-4 mt-6">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Projects
          </h3>
          <div className="space-y-1 max-h-64 overflow-y-auto custom-scrollbar">
            {projects.map((project) => (
              <NavLink
                key={project.id}
                to={`/projects/${project.id}`}
                className={({ isActive }) => `
                  flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm
                  ${isActive ? 'bg-gray-100' : 'hover:bg-gray-50'}
                `}
              >
                <div 
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: project.color }}
                />
                <span className="truncate">{project.name}</span>
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
