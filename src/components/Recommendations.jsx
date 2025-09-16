import React, { useState, useEffect } from 'react'
import { Heart, ShoppingCart, Filter, Star } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Card from './Card'
import Chip from './Chip'

const Recommendations = ({ onNavigate }) => {
  const { user, addToShoppingList, saveSnack } = useUser()
  const [activeFilter, setActiveFilter] = useState('all')
  const [recommendations, setRecommendations] = useState([])

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'protein', label: 'High Protein' },
    { id: 'fiber', label: 'High Fiber' },
    { id: 'low-sugar', label: 'Low Sugar' },
    { id: 'gluten-free', label: 'Gluten Free' },
  ]

  // Mock recommendations data
  const mockRecommendations = [
    {
      upc: 'rec-001',
      name: 'Organic Almond Butter Bars',
      brand: 'KIND',
      imageUrl: null,
      aiScore: 8.7,
      aiExplanation: 'Excellent source of healthy fats and protein with minimal added sugars.',
      nutritionalInfo: {
        'energy-kcal_100g': 480,
        'sugars_100g': 8,
        'fiber_100g': 7,
        'proteins_100g': 15,
      },
      tags: ['protein', 'fiber', 'gluten-free'],
      reason: 'Matches your weight-loss goals with high protein content',
    },
    {
      upc: 'rec-002',
      name: 'Greek Yogurt Parfait',
      brand: 'Chobani',
      imageUrl: null,
      aiScore: 8.3,
      aiExplanation: 'High in protein with probiotics for digestive health.',
      nutritionalInfo: {
        'energy-kcal_100g': 120,
        'sugars_100g': 12,
        'fiber_100g': 2,
        'proteins_100g': 18,
      },
      tags: ['protein', 'low-sugar'],
      reason: 'Perfect for energy goals with sustained protein release',
    },
    {
      upc: 'rec-003',
      name: 'Mixed Berry Trail Mix',
      brand: 'Nature Valley',
      imageUrl: null,
      aiScore: 7.9,
      aiExplanation: 'Balanced mix of nuts, seeds, and dried fruits providing sustained energy.',
      nutritionalInfo: {
        'energy-kcal_100g': 520,
        'sugars_100g': 15,
        'fiber_100g': 8,
        'proteins_100g': 12,
      },
      tags: ['fiber', 'protein'],
      reason: 'Great for sustained energy throughout the day',
    },
    {
      upc: 'rec-004',
      name: 'Coconut Protein Balls',
      brand: 'Raw Rev',
      imageUrl: null,
      aiScore: 8.1,
      aiExplanation: 'Plant-based protein with natural sweeteners and healthy fats.',
      nutritionalInfo: {
        'energy-kcal_100g': 350,
        'sugars_100g': 6,
        'fiber_100g': 5,
        'proteins_100g': 14,
      },
      tags: ['protein', 'low-sugar', 'gluten-free'],
      reason: 'Low sugar option that aligns with your health goals',
    },
  ]

  useEffect(() => {
    setRecommendations(mockRecommendations)
  }, [])

  const filteredRecommendations = recommendations.filter(rec => {
    if (activeFilter === 'all') return true
    return rec.tags.includes(activeFilter)
  })

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
          Recommended for You
        </h2>
        <p className="text-text-secondary">
          Personalized snack recommendations based on your preferences and goals
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex items-center space-x-4 mb-4">
          <Filter size={20} className="text-text-secondary" />
          <span className="font-medium text-text-primary">Filter by:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map(filter => (
            <Chip
              key={filter.id}
              variant="filter"
              isActive={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecommendations.map((snack) => (
          <Card key={snack.upc} className="overflow-hidden hover:shadow-lg transition-shadow">
            {/* Product Image Placeholder */}
            <div className="w-full h-40 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mb-4 rounded-lg">
              <span className="text-gray-400 text-sm">Product Image</span>
            </div>

            {/* Product Info */}
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-text-primary line-clamp-2">{snack.name}</h3>
                <p className="text-sm text-text-secondary">{snack.brand}</p>
              </div>

              {/* AI Score */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Star size={16} className="text-yellow-500" />
                  <span className={`font-bold ${getScoreColor(snack.aiScore)}`}>
                    {snack.aiScore}/10
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {snack.tags.slice(0, 2).map(tag => (
                    <Chip key={tag} variant="tag" className="text-xs">
                      {tag.replace('-', ' ')}
                    </Chip>
                  ))}
                </div>
              </div>

              {/* Reason */}
              <div className="bg-primary/5 p-3 rounded-lg">
                <p className="text-sm text-text-primary font-medium mb-1">Why this works for you:</p>
                <p className="text-sm text-text-secondary">{snack.reason}</p>
              </div>

              {/* Nutritional Highlights */}
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-center p-2 bg-bg rounded">
                  <div className="font-medium text-text-primary">{snack.nutritionalInfo['energy-kcal_100g']}</div>
                  <div className="text-text-secondary text-xs">kcal</div>
                </div>
                <div className="text-center p-2 bg-bg rounded">
                  <div className="font-medium text-text-primary">{snack.nutritionalInfo['proteins_100g']}g</div>
                  <div className="text-text-secondary text-xs">protein</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => saveSnack(snack)}
                  className="flex-1 flex items-center justify-center space-x-1 py-2 px-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Heart size={16} />
                  <span className="text-sm">Save</span>
                </button>
                <button
                  onClick={() => {
                    addToShoppingList(snack)
                    onNavigate('shopping')
                  }}
                  className="flex-1 flex items-center justify-center space-x-1 py-2 px-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  <ShoppingCart size={16} />
                  <span className="text-sm">Add</span>
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredRecommendations.length === 0 && (
        <Card className="text-center py-12">
          <Filter size={48} className="mx-auto mb-4 text-text-secondary opacity-50" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No recommendations found</h3>
          <p className="text-text-secondary mb-4">Try adjusting your filters or scan more snacks to get better recommendations.</p>
          <button 
            onClick={() => setActiveFilter('all')}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            Clear Filters
          </button>
        </Card>
      )}
    </div>
  )
}

export default Recommendations