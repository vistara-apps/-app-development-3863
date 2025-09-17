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
  const [user, setUser] = useState(null)
  const [subscriptionTier, setSubscriptionTier] = useState('free')
  const [generationsUsed, setGenerationsUsed] = useState(5)
  const [generationsLimit, setGenerationsLimit] = useState(10)

  useEffect(() => {
    // Load user data from localStorage (simulating authentication)
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      setSubscriptionTier(userData.subscriptionTier || 'free')
      setGenerationsUsed(userData.generationsUsed || 5)
    } else {
      // Default user for demo
      const defaultUser = {
        userId: 'demo-user',
        email: 'creator@example.com',
        name: 'Creator',
        subscriptionTier: 'free',
        generationsUsed: 5,
        createdAt: new Date().toISOString()
      }
      setUser(defaultUser)
      localStorage.setItem('user', JSON.stringify(defaultUser))
    }
  }, [])

  const updateGenerationsUsed = (increment = 1) => {
    const newCount = generationsUsed + increment
    setGenerationsUsed(newCount)
    
    if (user) {
      const updatedUser = { ...user, generationsUsed: newCount }
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
    }
  }

  const canGenerate = () => {
    if (subscriptionTier === 'pro') return true
    return generationsUsed < generationsLimit
  }

  const value = {
    user,
    setUser,
    subscriptionTier,
    setSubscriptionTier,
    generationsUsed,
    generationsLimit,
    updateGenerationsUsed,
    canGenerate
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}