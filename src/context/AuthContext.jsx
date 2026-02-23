import React, { createContext, useState, useContext, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const [loading, setLoading] = useState(false)

  const login = (username, password) => {
    setLoading(true)

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === 'testuser' && password === 'Test123') {

          const userData = { username }

          setUser(userData)

          localStorage.setItem('user', JSON.stringify(userData))

          setLoading(false)
          resolve({ success: true })

        } else {
          setLoading(false)
          reject(new Error('Invalid credentials'))
        }
      }, 500)
    })
  }

  const logout = () => {
    setUser(null)

    localStorage.removeItem('user')
  }

  const value = {
    user,
    loading,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}