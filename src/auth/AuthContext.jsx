import { createContext, useContext, useMemo, useState } from 'react'

const STORAGE_KEY = 'nyuszillak_jwt'
const AuthContext = createContext(null)

function parseJwtPayload(token) {
  try {
    const part = token.split('.')[1]
    if (!part) return null
    const json = atob(part.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(json)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY) || '')

  const loginWithToken = (newToken) => {
    localStorage.setItem(STORAGE_KEY, newToken)
    setToken(newToken)
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setToken('')
  }

  const value = useMemo(() => {
    const claims = token ? parseJwtPayload(token) : null
    const isExpired = claims?.exp ? claims.exp * 1000 < Date.now() : false
    const activeToken = isExpired ? '' : token

    return {
      token: activeToken,
      isAuthenticated: Boolean(activeToken),
      userEmail: claims?.email || '',
      userId: claims?.id || claims?.sub || null,
      claims: activeToken ? claims : null,
      loginWithToken,
      logout,
    }
  }, [token])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}