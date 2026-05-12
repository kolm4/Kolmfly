import { createContext, useContext, useState, useEffect } from 'react'

const STORAGE_KEY = 'fly_auth'

const AuthContext = createContext(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth used outside AuthProvider')
  return ctx
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authModalOpen, setAuthModalOpen] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const data = JSON.parse(raw)
        if (data && data.phone) setUser({ phone: data.phone })
      }
    } catch (_) {}
  }, [])

  const login = (phone) => {
    const normalized = (phone || '').replace(/\D/g, '')
    const display = normalized.length >= 11 ? formatPhoneDisplay(normalized.slice(-10)) : phone || '+7'
    setUser({ phone: display })
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ phone: display }))
    } catch (_) {}
    setAuthModalOpen(false)
  }

  const logout = () => {
    setUser(null)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (_) {}
  }

  return (
    <AuthContext.Provider
      value={{
        isAuth: !!user,
        userPhone: user?.phone ?? null,
        login,
        logout,
        authModalOpen,
        setAuthModalOpen,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

function formatPhoneDisplay(digits) {
  if (digits.length < 10) return '+7 ' + digits
  return `+7 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 8)}-${digits.slice(8, 10)}`
}

export function formatPhoneInput(value) {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 0) return ''
  let d = digits
  if (d.startsWith('8')) d = d.slice(1)
  if (d.startsWith('7')) d = d.slice(1)
  if (d.length > 10) d = d.slice(0, 10)
  if (d.length === 0) return ''
  if (d.length <= 3) return `+7 (${d}`
  if (d.length <= 6) return `+7 (${d.slice(0, 3)}) ${d.slice(3)}`
  return `+7 (${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6, 8)}${d.length > 8 ? '-' + d.slice(8) : ''}`
}

export function getPhoneDigits(value) {
  return value.replace(/\D/g, '').replace(/^[78]/, '').slice(0, 10)
}
