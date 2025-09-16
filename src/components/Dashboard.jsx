import React from 'react'
import { Camera, TrendingUp, Target, Award } from 'lucide-react'
import { useUser } from '../context/UserContext'
import Card from './Card'
import Chip from './Chip'

const Dashboard = ({ onNavigate }) => {
  const { user, scannedSnacks } = useUser()

  const stats = [
    { label: 'Scans This Week', value: user.scanHistory.length, icon: Camera, color: 'text-accent' },
    { label: 'Health Score Avg', value: '7.2', icon: TrendingUp, color: 'text-primary' },
    { label: 'Goals Met', value: '3/5', icon: Target, color: 'text-orange-500' },
    { label: 'Streak Days', value: '12', icon: Award, color: 'text-purple-500' },
  ]

  const recentScans = scannedSnacks.slice(0, 3)

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Welcome Section */}
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
          Welcome back, {user.username}!
        </h2>
        <p className="text-text-secondary">
          Ready to make smarter snacking choices today?
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <Card 
          onClick={() => onNavigate('scanner')}
          className="cursor-pointer hover:shadow-lg transition-shadow bg-gradient-to-br from-primary to-primary/80 text-white"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Camera size={24} />
            </div>
            <div>
              <h3 className="font-semibold">Scan a Snack</h3>
              <p className="text-sm opacity-90">Get instant nutrition insights</p>
            </div>
          </div>
        </Card>

        <Card 
          onClick={() => onNavigate('recommendations')}
          className="cursor-pointer hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Get Recommendations</h3>
              <p className="text-sm text-text-secondary">Discover healthier options</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="text-center">
              <Icon size={24} className={`mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </Card>
          )
        })}
      </div>

      {/* Recent Activity */}
      <Card className="mb-6">
        <h3 className="font-semibold text-text-primary mb-4">Recent Scans</h3>
        {recentScans.length > 0 ? (
          <div className="space-y-3">
            {recentScans.map((snack, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-lg">
                <div className="flex items-center space-x-3">
                  <img 
                    src={snack.imageUrl || '/api/placeholder/40/40'} 
                    alt={snack.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <div>
                    <div className="font-medium text-text-primary">{snack.name}</div>
                    <div className="text-sm text-text-secondary">{snack.brand}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Chip variant="nutritionScore" score={snack.aiScore || 7.5} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Camera size={48} className="mx-auto mb-4 text-text-secondary opacity-50" />
            <p className="text-text-secondary">No scans yet. Start by scanning your first snack!</p>
            <button 
              onClick={() => onNavigate('scanner')}
              className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Scan Now
            </button>
          </div>
        )}
      </Card>

      {/* Goals & Preferences */}
      <Card>
        <h3 className="font-semibold text-text-primary mb-4">Your Health Goals</h3>
        <div className="flex flex-wrap gap-2">
          {user.preferences.goals.map((goal, index) => (
            <Chip key={index} variant="tag">
              {goal.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Chip>
          ))}
          <button 
            onClick={() => onNavigate('profile')}
            className="px-3 py-1 border border-dashed border-text-secondary/30 rounded-full text-sm text-text-secondary hover:border-primary hover:text-primary transition-colors"
          >
            + Add Goal
          </button>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard