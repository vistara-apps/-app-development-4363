import React, { useState } from 'react'
import { User, Target, AlertCircle, Settings, Save } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Card from './Card'
import Chip from './Chip'

const UserProfile = ({ onNavigate }) => {
  const { user, updatePreferences } = useUser()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    diet: user.preferences.diet,
    goals: [...user.preferences.goals],
    allergies: [...user.preferences.allergies],
  })

  const dietOptions = [
    { id: 'balanced', label: 'Balanced' },
    { id: 'low-carb', label: 'Low Carb' },
    { id: 'low-fat', label: 'Low Fat' },
    { id: 'high-protein', label: 'High Protein' },
    { id: 'keto', label: 'Ketogenic' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'vegetarian', label: 'Vegetarian' },
  ]

  const goalOptions = [
    { id: 'weight-loss', label: 'Weight Loss' },
    { id: 'weight-gain', label: 'Weight Gain' },
    { id: 'muscle-gain', label: 'Muscle Gain' },
    { id: 'energy', label: 'More Energy' },
    { id: 'heart-health', label: 'Heart Health' },
    { id: 'digestive-health', label: 'Digestive Health' },
    { id: 'blood-sugar', label: 'Blood Sugar Control' },
  ]

  const allergyOptions = [
    { id: 'nuts', label: 'Nuts' },
    { id: 'dairy', label: 'Dairy' },
    { id: 'gluten', label: 'Gluten' },
    { id: 'soy', label: 'Soy' },
    { id: 'eggs', label: 'Eggs' },
    { id: 'shellfish', label: 'Shellfish' },
    { id: 'fish', label: 'Fish' },
  ]

  const handleToggleItem = (category, id) => {
    setFormData(prev => ({
      ...prev,
      [category]: prev[category].includes(id)
        ? prev[category].filter(item => item !== id)
        : [...prev[category], id]
    }))
  }

  const handleSave = () => {
    updatePreferences(formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      diet: user.preferences.diet,
      goals: [...user.preferences.goals],
      allergies: [...user.preferences.allergies],
    })
    setIsEditing(false)
  }

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
            Profile Settings
          </h2>
          <p className="text-text-secondary">
            Customize your preferences for better recommendations
          </p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center space-x-2"
          >
            <Settings size={16} />
            <span>Edit</span>
          </button>
        ) : (
          <div className="flex space-x-2">
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-300 text-text-primary rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center space-x-2"
            >
              <Save size={16} />
              <span>Save</span>
            </button>
          </div>
        )}
      </div>

      {/* User Info */}
      <Card className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <User size={32} className="text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-text-primary">{user.username}</h3>
            <p className="text-text-secondary">Member since December 2024</p>
            <div className="flex items-center space-x-4 mt-2 text-sm text-text-secondary">
              <span>{user.scanHistory.length} scans</span>
              <span>{user.savedSnacks.length} saved snacks</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Diet Preference */}
      <Card className="mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <Target size={20} className="text-accent" />
          <h3 className="font-semibold text-text-primary">Diet Preference</h3>
        </div>
        
        {!isEditing ? (
          <div className="flex flex-wrap gap-2">
            <Chip variant="tag" className="bg-accent/10 text-accent">
              {dietOptions.find(d => d.id === user.preferences.diet)?.label || 'Balanced'}
            </Chip>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {dietOptions.map(option => (
              <button
                key={option.id}
                onClick={() => setFormData(prev => ({ ...prev, diet: option.id }))}
                className={`p-3 rounded-lg border text-sm transition-colors ${
                  formData.diet === option.id
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-gray-300 hover:border-accent hover:bg-accent/5'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </Card>

      {/* Health Goals */}
      <Card className="mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <Target size={20} className="text-primary" />
          <h3 className="font-semibold text-text-primary">Health Goals</h3>
        </div>
        
        {!isEditing ? (
          <div className="flex flex-wrap gap-2">
            {user.preferences.goals.map(goal => (
              <Chip key={goal} variant="tag">
                {goalOptions.find(g => g.id === goal)?.label || goal}
              </Chip>
            ))}
            {user.preferences.goals.length === 0 && (
              <p className="text-text-secondary">No goals set</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {goalOptions.map(option => {
              const isSelected = formData.goals.includes(option.id)
              return (
                <button
                  key={option.id}
                  onClick={() => handleToggleItem('goals', option.id)}
                  className={`p-3 rounded-lg border text-sm transition-colors text-left ${
                    isSelected
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-300 hover:border-primary hover:bg-primary/5'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        )}
      </Card>

      {/* Allergies & Restrictions */}
      <Card className="mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <AlertCircle size={20} className="text-red-500" />
          <h3 className="font-semibold text-text-primary">Allergies & Restrictions</h3>
        </div>
        
        {!isEditing ? (
          <div className="flex flex-wrap gap-2">
            {user.preferences.allergies.map(allergy => (
              <Chip key={allergy} variant="tag" className="bg-red-100 text-red-800">
                {allergyOptions.find(a => a.id === allergy)?.label || allergy}
              </Chip>
            ))}
            {user.preferences.allergies.length === 0 && (
              <p className="text-text-secondary">No allergies reported</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {allergyOptions.map(option => {
              const isSelected = formData.allergies.includes(option.id)
              return (
                <button
                  key={option.id}
                  onClick={() => handleToggleItem('allergies', option.id)}
                  className={`p-3 rounded-lg border text-sm transition-colors ${
                    isSelected
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-300 hover:border-red-500 hover:bg-red-50'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        )}
      </Card>

      {/* Stats */}
      <Card>
        <h3 className="font-semibold text-text-primary mb-4">Your Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{user.scanHistory.length}</div>
            <div className="text-sm text-text-secondary">Total Scans</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{user.savedSnacks.length}</div>
            <div className="text-sm text-text-secondary">Saved Snacks</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-500">{user.shoppingList.length}</div>
            <div className="text-sm text-text-secondary">Shopping List</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-500">7.3</div>
            <div className="text-sm text-text-secondary">Avg. Score</div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default UserProfile