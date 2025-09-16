import React from 'react'
import { X, Heart, ShoppingCart, TrendingUp, AlertTriangle } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Card from './Card'
import Chip from './Chip'
import ProgressBar from './ProgressBar'

const NutritionAnalysis = ({ snack, onClose, onNavigate }) => {
  const { addToShoppingList, saveSnack } = useUser()

  const nutritionalData = [
    { label: 'Calories', value: snack.nutritionalInfo['energy-kcal_100g'] || 0, unit: 'kcal', max: 600 },
    { label: 'Sugar', value: snack.nutritionalInfo['sugars_100g'] || 0, unit: 'g', max: 25 },
    { label: 'Fiber', value: snack.nutritionalInfo['fiber_100g'] || 0, unit: 'g', max: 10, isGood: true },
    { label: 'Protein', value: snack.nutritionalInfo['proteins_100g'] || 0, unit: 'g', max: 20, isGood: true },
  ]

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreLabel = (score) => {
    if (score >= 8) return 'Excellent'
    if (score >= 6) return 'Good'
    return 'Poor'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-text-primary">{snack.name}</h2>
          <p className="text-text-secondary">{snack.brand}</p>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-bg rounded-lg transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Product Image */}
      {snack.imageUrl && (
        <div className="flex justify-center">
          <img 
            src={snack.imageUrl} 
            alt={snack.name}
            className="w-32 h-32 object-cover rounded-lg"
          />
        </div>
      )}

      {/* AI Score */}
      <Card className="text-center">
        <div className="mb-4">
          <div className={`text-4xl font-bold ${getScoreColor(snack.aiScore)}`}>
            {snack.aiScore}/10
          </div>
          <div className="text-lg font-medium text-text-primary">
            {getScoreLabel(snack.aiScore)} Choice
          </div>
        </div>
        <ProgressBar value={snack.aiScore * 10} max={100} variant="nutritionScore" />
      </Card>

      {/* AI Explanation */}
      <Card>
        <div className="flex items-start space-x-3">
          <TrendingUp size={20} className="text-accent mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-text-primary mb-2">AI Analysis</h3>
            <p className="text-text-secondary">{snack.aiExplanation}</p>
          </div>
        </div>
      </Card>

      {/* Nutritional Breakdown */}
      <Card>
        <h3 className="font-semibold text-text-primary mb-4">Nutritional Information (per 100g)</h3>
        <div className="grid grid-cols-2 gap-4">
          {nutritionalData.map((nutrient, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">{nutrient.label}</span>
                <span className="font-medium">{nutrient.value}{nutrient.unit}</span>
              </div>
              <ProgressBar 
                value={nutrient.value} 
                max={nutrient.max} 
                variant={nutrient.isGood ? 'good' : 'default'}
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Ingredients */}
      {snack.ingredientList && (
        <Card>
          <h3 className="font-semibold text-text-primary mb-2">Ingredients</h3>
          <p className="text-sm text-text-secondary">{snack.ingredientList}</p>
        </Card>
      )}

      {/* Health Insights */}
      <Card>
        <h3 className="font-semibold text-text-primary mb-3">Health Insights</h3>
        <div className="space-y-2">
          {snack.aiScore >= 8 && (
            <Chip variant="status" className="bg-green-100 text-green-800">
              Great choice for your health goals!
            </Chip>
          )}
          {snack.nutritionalInfo['sugars_100g'] > 20 && (
            <Chip variant="status" className="bg-yellow-100 text-yellow-800">
              High in sugar - consume in moderation
            </Chip>
          )}
          {snack.nutritionalInfo['fiber_100g'] >= 5 && (
            <Chip variant="status" className="bg-blue-100 text-blue-800">
              Good source of fiber
            </Chip>
          )}
        </div>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => {
            saveSnack(snack)
            // Show feedback
          }}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-bg border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <Heart size={18} />
          <span>Save Snack</span>
        </button>
        
        <button
          onClick={() => {
            addToShoppingList(snack)
            onNavigate('shopping')
          }}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
        >
          <ShoppingCart size={18} />
          <span>Add to List</span>
        </button>
        
        <button
          onClick={() => {
            onClose()
            onNavigate('recommendations')
          }}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <TrendingUp size={18} />
          <span>Find Better</span>
        </button>
      </div>
    </div>
  )
}

export default NutritionAnalysis