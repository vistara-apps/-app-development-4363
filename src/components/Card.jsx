import React from 'react'

const Card = ({ children, className = '', variant = 'default', onClick, ...props }) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card p-4 md:p-6'
  
  const variants = {
    default: '',
    social: 'border border-gray-200',
    glass: 'glass-effect',
  }

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`

  if (onClick) {
    return (
      <button
        className={`${combinedClasses} text-left w-full`}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    )
  }

  return (
    <div className={combinedClasses} {...props}>
      {children}
    </div>
  )
}

export default Card