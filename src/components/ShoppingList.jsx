import React, { useState } from 'react'
import { Trash2, Check, ShoppingCart, Plus } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Card from './Card'
import Chip from './Chip'

const ShoppingList = ({ onNavigate }) => {
  const { user, removeFromShoppingList } = useUser()
  const [checkedItems, setCheckedItems] = useState(new Set())

  const toggleCheck = (upc) => {
    const newChecked = new Set(checkedItems)
    if (newChecked.has(upc)) {
      newChecked.delete(upc)
    } else {
      newChecked.add(upc)
    }
    setCheckedItems(newChecked)
  }

  const clearCheckedItems = () => {
    checkedItems.forEach(upc => removeFromShoppingList(upc))
    setCheckedItems(new Set())
  }

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
            Shopping List
          </h2>
          <p className="text-text-secondary">
            {user.shoppingList.length} items • {checkedItems.size} completed
          </p>
        </div>
        {checkedItems.size > 0 && (
          <button
            onClick={clearCheckedItems}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
          >
            <Check size={16} />
            <span>Clear Completed</span>
          </button>
        )}
      </div>

      {/* Shopping List Items */}
      {user.shoppingList.length > 0 ? (
        <div className="space-y-4">
          {user.shoppingList.map((snack) => {
            const isChecked = checkedItems.has(snack.upc)
            return (
              <Card 
                key={snack.upc} 
                className={`transition-all ${isChecked ? 'opacity-60 bg-green-50' : ''}`}
              >
                <div className="flex items-center space-x-4">
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleCheck(snack.upc)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      isChecked 
                        ? 'bg-green-500 border-green-500 text-white' 
                        : 'border-gray-300 hover:border-primary'
                    }`}
                  >
                    {isChecked && <Check size={14} />}
                  </button>

                  {/* Product Image */}
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    {snack.imageUrl ? (
                      <img 
                        src={snack.imageUrl} 
                        alt={snack.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <span className="text-gray-400 text-xs">IMG</span>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium ${isChecked ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
                      {snack.name}
                    </h3>
                    <p className="text-sm text-text-secondary">{snack.brand}</p>
                    
                    {/* Nutrition Highlights */}
                    <div className="flex items-center space-x-4 mt-2">
                      <Chip variant="nutritionScore" score={snack.aiScore} />
                      <span className="text-xs text-text-secondary">
                        {snack.nutritionalInfo['energy-kcal_100g']} kcal
                      </span>
                      <span className="text-xs text-text-secondary">
                        {snack.nutritionalInfo['proteins_100g']}g protein
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col space-y-2">
                    <button
                      onClick={() => removeFromShoppingList(snack.upc)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove from list"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        /* Empty State */
        <Card className="text-center py-12">
          <ShoppingCart size={64} className="mx-auto mb-4 text-text-secondary opacity-50" />
          <h3 className="text-xl font-medium text-text-primary mb-2">Your shopping list is empty</h3>
          <p className="text-text-secondary mb-6">
            Add snacks from your scans or recommendations to build your healthy shopping list.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button 
              onClick={() => onNavigate('scanner')}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
            >
              <Plus size={20} />
              <span>Scan a Snack</span>
            </button>
            <button 
              onClick={() => onNavigate('recommendations')}
              className="px-6 py-3 border border-gray-300 text-text-primary rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Browse Recommendations</span>
            </button>
          </div>
        </Card>
      )}

      {/* Shopping Tips */}
      {user.shoppingList.length > 0 && (
        <Card className="mt-6 bg-blue-50">
          <h3 className="font-semibold text-text-primary mb-2">Shopping Tips</h3>
          <ul className="text-sm text-text-secondary space-y-1">
            <li>• Check unit prices to find the best deals</li>
            <li>• Look for sales on your saved healthy snacks</li>
            <li>• Consider buying in bulk for frequently consumed items</li>
            <li>• Don't forget to check expiration dates</li>
          </ul>
        </Card>
      )}
    </div>
  )
}

export default ShoppingList