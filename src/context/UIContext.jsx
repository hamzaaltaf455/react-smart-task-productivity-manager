import React, { createContext, useState, useCallback } from 'react'

export const UIContext = createContext()

export const UIProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState(null)
  const [toast, setToast] = useState(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  // Modal management
  const openModal = useCallback((content) => {
    setModalContent(content)
    setIsModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setIsModalOpen(false)
    setTimeout(() => setModalContent(null), 200) // Wait for animation
  }, [])

  // Toast notifications
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type, id: Date.now() })
    
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToast(null)
    }, 3000)
  }, [])

  const hideToast = useCallback(() => {
    setToast(null)
  }, [])

  // Sidebar management
  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev)
  }, [])

  const value = {
    // Modal
    isModalOpen,
    modalContent,
    openModal,
    closeModal,
    
    // Toast
    toast,
    showToast,
    hideToast,
    
    // Sidebar
    sidebarCollapsed,
    setSidebarCollapsed,
    toggleSidebar
  }

  return (
    <UIContext.Provider value={value}>
      {children}
    </UIContext.Provider>
  )
}
