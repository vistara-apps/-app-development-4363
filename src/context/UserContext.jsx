import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user-123',
    username: 'HealthySnacker',
    preferences: {
      diet: 'balanced',
      goals: ['weight-loss', 'energy'],
      allergies: [],
    },
    scanHistory: [],
    savedSnacks: [],
    shoppingList: [],
  })

  const [scannedSnacks, setScannedSnacks] = useState([])
  const [recommendations, setRecommendations] = useState([])

  const addToScanHistory = (snack) => {
    const scan = {
      scanId: Date.now().toString(),
      userId: user.userId,
      snackUpc: snack.upc,
      timestamp: new Date().toISOString(),
      snack,
    }
    setUser(prev => ({
      ...prev,
      scanHistory: [scan, ...prev.scanHistory].slice(0, 50) // Keep last 50 scans
    }))
    setScannedSnacks(prev => [snack, ...prev].slice(0, 20))
  }

  const addToShoppingList = (snack) => {
    setUser(prev => ({
      ...prev,
      shoppingList: [...prev.shoppingList.filter(item => item.upc !== snack.upc), snack]
    }))
  }

  const removeFromShoppingList = (upc) => {
    setUser(prev => ({
      ...prev,
      shoppingList: prev.shoppingList.filter(item => item.upc !== upc)
    }))
  }

  const saveSnack = (snack) => {
    setUser(prev => ({
      ...prev,
      savedSnacks: [...prev.savedSnacks.filter(item => item.upc !== snack.upc), snack]
    }))
  }

  const updatePreferences = (newPreferences) => {
    setUser(prev => ({
      ...prev,
      preferences: { ...prev.preferences, ...newPreferences }
    }))
  }

  const addRecommendation = (recommendation) => {
    setRecommendations(prev => [recommendation, ...prev].slice(0, 10))
  }

  const value = {
    user,
    scannedSnacks,
    recommendations,
    addToScanHistory,
    addToShoppingList,
    removeFromShoppingList,
    saveSnack,
    updatePreferences,
    addRecommendation,
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}