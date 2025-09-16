import React from 'react'

const Chip = ({ children, variant = 'default', className = '', onClick, isActive, score, ...props }) => {
  const baseClasses = 'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-colors'
  
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    filter: isActive 
      ? 'bg-primary text-white' 
      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 cursor-pointer',
    tag: 'bg-blue-100 text-blue-800',
    status: 'bg-green-100 text-green-800',
    nutritionScore: getScoreStyle(score),
  }

  function getScoreStyle(score) {
    if (score >= 8) return 'bg-green-100 text-green-800'
    if (score >= 6) return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`

  if (onClick) {
    return (
      <button
        className={combinedClasses}
        onClick={onClick}
        {...props}
      >
        {variant === 'nutritionScore' ? `${score}/10` : children}
      </button>
    )
  }

  return (
    <span className={combinedClasses} {...props}>
      {variant === 'nutritionScore' ? `${score}/10` : children}
    </span>
  )
}

export default Chip