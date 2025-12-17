import { jwtDecode } from 'jwt-decode'
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { User } from '../types'

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (token: string, roleHint?: User['role']) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    if (!token) {
      setUser(null)
      return
    }
    try {
      const decoded: any = jwtDecode(token)
      const email = decoded.sub as string
      const role =
        (decoded.role as User['role']) ||
        (decoded.roles && Array.isArray(decoded.roles) ? decoded.roles[0] : undefined)
      const id = decoded.userId as number | undefined
      setUser({ email, role: role ?? undefined, id })
    } catch (e) {
      console.error('Invalid token', e)
      logout()
    }
  }, [token])

  const login = (newToken: string, roleHint?: User['role']) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
    if (roleHint && user) {
      setUser({ ...user, role: roleHint })
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}