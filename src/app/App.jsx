import React, { useContext } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { ProjectProvider } from '../context/ProjectContext'
import { TaskProvider } from '../context/TaskContext'
import { UIProvider, UIContext } from '../context/UIContext'
import AppRoutes from './routes'
import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import Modal from '../components/ui/Modal'
import Toast from '../components/ui/Toast'

const AppContent = () => {
  const { isModalOpen, modalContent, closeModal, toast, hideToast } = useContext(UIContext)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Sidebar />
      <AppRoutes />
      
      {/* Global Modal */}
      {isModalOpen && modalContent && (
        <Modal 
          isOpen={isModalOpen} 
          onClose={closeModal}
          title={modalContent.title}
          size={modalContent.size}
        >
          {modalContent.content}
        </Modal>
      )}
      
      {/* Global Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <UIProvider>
        <ProjectProvider>
          <TaskProvider>
            <AppContent />
          </TaskProvider>
        </ProjectProvider>
      </UIProvider>
    </BrowserRouter>
  )
}

export default App
