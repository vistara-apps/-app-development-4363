import React from 'react'

const ProgressBar = ({ value, max, variant = 'default', className = '' }) => {
  const percentage = Math.min((value / max) * 100, 100)
  
  const variants = {
    default: 'bg-gray-200',
    nutritionScore: 'bg-gray-200',
    good: 'bg-green-100',
  }

  const barVariants = {
    default: 'bg-blue-500',
    nutritionScore: percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500',
    good: 'bg-green-500',
  }

  return (
    <div className={`w-full h-2 rounded-full ${variants[variant]} ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-300 ${barVariants[variant]}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

export default ProgressBar