import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from '../pages/dashboard/Dashboard'
import ProjectList from '../pages/projects/ProjectList'
import ProjectDetails from '../pages/projects/ProjectDetails'
import KanbanBoard from '../pages/tasks/KanbanBoard'
import TaskList from '../pages/tasks/TaskList'
import TaskDetails from '../pages/tasks/TaskDetails'
import CalendarView from '../pages/calendar/CalendarView'
import Settings from '../pages/settings/Settings'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/projects" element={<ProjectList />} />
      <Route path="/projects/:id" element={<ProjectDetails />} />
      <Route path="/tasks" element={<KanbanBoard />} />
      <Route path="/tasks/list" element={<TaskList />} />
      <Route path="/tasks/:id" element={<TaskDetails />} />
      <Route path="/calendar" element={<CalendarView />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  )
}

export default AppRoutes
