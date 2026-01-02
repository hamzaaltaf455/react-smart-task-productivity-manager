import React, { useContext } from 'react'
import { Plus } from 'lucide-react'
import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/ui/Button'
import ProjectCard from './components/ProjectCard'
import ProjectForm from './components/ProjectForm'
import { useProjects } from '../../hooks/useProjects'
import { UIContext } from '../../context/UIContext'

const ProjectList = () => {
  const { projects, createProject, updateProject, deleteProject } = useProjects()
  const { openModal, closeModal, showToast } = useContext(UIContext)

  const handleCreateProject = () => {
    openModal({
      title: 'Create New Project',
      size: 'md',
      content: (
        <ProjectForm
          onSubmit={(data) => {
            createProject(data)
            closeModal()
            showToast('Project created successfully', 'success')
          }}
          onCancel={closeModal}
        />
      )
    })
  }

  const handleEditProject = (project) => {
    openModal({
      title: 'Edit Project',
      size: 'md',
      content: (
        <ProjectForm
          project={project}
          onSubmit={(data) => {
            updateProject(project.id, data)
            closeModal()
            showToast('Project updated successfully', 'success')
          }}
          onCancel={closeModal}
        />
      )
    })
  }

  const handleDeleteProject = (projectId) => {
    if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      deleteProject(projectId)
      showToast('Project deleted successfully', 'success')
    }
  }

  return (
    <PageContainer
      title="Projects"
      subtitle="Manage and organize your projects"
      actions={
        <Button 
          variant="primary" 
          onClick={handleCreateProject}
          icon={<Plus size={20} />}
        >
          New Project
        </Button>
      }
    >
      {projects.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus size={40} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
          <p className="text-gray-600 mb-6">Get started by creating your first project</p>
          <Button variant="primary" onClick={handleCreateProject}>
            Create Project
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={handleEditProject}
              onDelete={handleDeleteProject}
            />
          ))}
        </div>
      )}
    </PageContainer>
  )
}

export default ProjectList
