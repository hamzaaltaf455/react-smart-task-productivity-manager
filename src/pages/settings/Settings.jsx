import React, { useContext } from 'react'
import { Trash2 } from 'lucide-react'
import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/ui/Button'
import { useTasks } from '../../hooks/useTasks'
import { useProjects } from '../../hooks/useProjects'
import { UIContext } from '../../context/UIContext'

const Settings = () => {
  const { tasks } = useTasks()
  const { projects } = useProjects()
  const { showToast } = useContext(UIContext)

  const handleClearAllData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      localStorage.clear()
      showToast('All data cleared. Refreshing...', 'success')
      setTimeout(() => {
        window.location.reload()
      }, 1000)
    }
  }

  const handleExportData = () => {
    const data = {
      tasks,
      projects,
      exportedAt: new Date().toISOString()
    }
    
    const dataStr = JSON.stringify(data, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `taskflow-backup-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    
    showToast('Data exported successfully', 'success')
  }

  const stats = [
    { label: 'Total Projects', value: projects.length },
    { label: 'Total Tasks', value: tasks.length },
    { label: 'Completed Tasks', value: tasks.filter(t => t.status === 'completed').length },
    { label: 'Storage Used', value: `${Math.round(JSON.stringify({ tasks, projects }).length / 1024)} KB` }
  ]

  return (
    <PageContainer
      title="Settings"
      subtitle="Manage your application settings and data"
    >
      <div className="max-w-4xl space-y-6">
        {/* Statistics */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Data Management */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">Export Data</h4>
                <p className="text-sm text-gray-600">Download all your tasks and projects as JSON</p>
              </div>
              <Button variant="secondary" onClick={handleExportData}>
                Export
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
              <div>
                <h4 className="font-medium text-red-900">Clear All Data</h4>
                <p className="text-sm text-red-600">Permanently delete all tasks and projects</p>
              </div>
              <Button 
                variant="danger" 
                onClick={handleClearAllData}
                icon={<Trash2 size={18} />}
              >
                Clear Data
              </Button>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">About</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong className="text-gray-900">Application:</strong> Smart Task & Productivity Manager</p>
            <p><strong className="text-gray-900">Version:</strong> 1.0.0</p>
            <p><strong className="text-gray-900">Storage:</strong> Local Storage (Browser)</p>
            <p className="pt-2">
              This application stores all data locally in your browser. 
              No data is sent to any server. Make sure to export your data regularly as a backup.
            </p>
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Keyboard Shortcuts</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Create new task</span>
              <kbd className="px-2 py-1 bg-gray-100 rounded text-gray-900 font-mono text-xs">Ctrl + N</kbd>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Search</span>
              <kbd className="px-2 py-1 bg-gray-100 rounded text-gray-900 font-mono text-xs">Ctrl + K</kbd>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Close modal</span>
              <kbd className="px-2 py-1 bg-gray-100 rounded text-gray-900 font-mono text-xs">ESC</kbd>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}

export default Settings
