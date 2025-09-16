import React, { useEffect } from 'react'

const Modal = ({ isOpen, onClose, children, variant = 'default' }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  const variants = {
    default: 'max-w-lg',
    filterOptions: 'max-w-md',
    recommendationDetails: 'max-w-2xl',
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className={`relative bg-surface rounded-xl shadow-modal p-6 w-full ${variants[variant]} max-h-[90vh] overflow-y-auto animate-slide-up`}>
        {children}
      </div>
    </div>
  )
}

export default Modal