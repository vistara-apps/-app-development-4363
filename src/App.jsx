import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Scanner from './components/Scanner'
import Dashboard from './components/Dashboard'
import Recommendations from './components/Recommendations'
import ShoppingList from './components/ShoppingList'
import UserProfile from './components/UserProfile'
import { UserProvider } from './context/UserContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')

  const renderView = () => {
    switch (currentView) {
      case 'scanner':
        return <Scanner onNavigate={setCurrentView} />
      case 'recommendations':
        return <Recommendations onNavigate={setCurrentView} />
      case 'shopping':
        return <ShoppingList onNavigate={setCurrentView} />
      case 'profile':
        return <UserProfile onNavigate={setCurrentView} />
      default:
        return <Dashboard onNavigate={setCurrentView} />
    }
  }

  return (
    <UserProvider>
      <AppShell currentView={currentView} onNavigate={setCurrentView}>
        {renderView()}
      </AppShell>
    </UserProvider>
  )
}

export default App