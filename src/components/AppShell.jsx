import React from 'react'
import { Home, Camera, Heart, ShoppingCart, User } from 'lucide-react'

const AppShell = ({ children, currentView, onNavigate }) => {
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'scanner', icon: Camera, label: 'Scan' },
    { id: 'recommendations', icon: Heart, label: 'Discover' },
    { id: 'shopping', icon: ShoppingCart, label: 'List' },
    { id: 'profile', icon: User, label: 'Profile' },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-effect border-b px-4 py-3 md:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SS</span>
            </div>
            <h1 className="text-xl font-bold text-text-primary">SnackSensei</h1>
          </div>
          <span className="text-sm text-text-secondary hidden sm:block">
            Your AI-powered guide to smarter snacking
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20 md:pb-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t px-4 py-2 md:hidden">
        <div className="flex justify-around">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'text-primary bg-primary/10' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden md:block fixed left-0 top-16 bottom-0 w-64 bg-surface border-r p-6">
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'text-primary bg-primary/10' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Desktop Content Area */}
      <div className="hidden md:block ml-64 pt-16">
        {/* Content is rendered here on desktop */}
      </div>
    </div>
  )
}

export default AppShell