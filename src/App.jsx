import { useState, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import OnboardingTour from './components/OnboardingTour'
import { useLocalStorage } from './hooks/useLocalStorage'

function App() {
  const [user, setUser] = useLocalStorage('streamclip-user', null)
  const [showOnboarding, setShowOnboarding] = useLocalStorage('streamclip-onboarding', true)
  const [clips, setClips] = useLocalStorage('streamclip-clips', [])
  const [analytics, setAnalytics] = useLocalStorage('streamclip-analytics', {})

  // Mock user authentication
  const handleLogin = (platform) => {
    const mockUser = {
      userId: 'user-123',
      username: `streamer_${Math.random().toString(36).substr(2, 9)}`,
      email: 'streamer@example.com',
      platformAccountIds: { [platform]: `${platform}_id_123` },
      subscriptionTier: 'free',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setUser(mockUser)
  }

  const handleLogout = () => {
    setUser(null)
    setShowOnboarding(true)
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-8 text-center">
          <div>
            <h1 className="text-display bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              StreamClip Pro
            </h1>
            <p className="text-body text-text-secondary mt-4">
              Effortlessly create, edit, and grow your stream with AI-powered clips
            </p>
          </div>
          
          <div className="space-y-4">
            <button
              onClick={() => handleLogin('twitch')}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Connect with Twitch
            </button>
            <button
              onClick={() => handleLogin('youtube')}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Connect with YouTube
            </button>
          </div>
          
          <p className="text-caption text-text-secondary">
            Free plan includes 5 clips per month. Upgrade anytime for unlimited access.
          </p>
        </div>
        <Toaster position="top-right" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <AppShell user={user} onLogout={handleLogout}>
        <Dashboard 
          user={user}
          clips={clips}
          setClips={setClips}
          analytics={analytics}
          setAnalytics={setAnalytics}
        />
      </AppShell>
      
      {showOnboarding && (
        <OnboardingTour onComplete={() => setShowOnboarding(false)} />
      )}
      
      <Toaster position="top-right" />
    </div>
  )
}

export default App