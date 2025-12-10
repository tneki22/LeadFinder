import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { useState, type ReactElement } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Home from './pages/Home'
import Recommended from './pages/Recommended'
import Profile from './pages/Profile'
import CreateOrder from './pages/CreateOrder'
import Header from './components/layout/Header'
import AuthDialog from './components/auth/AuthDialog'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
  },
})

const ProtectedRoute = ({ children }: { children: ReactElement }) => {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) {
    return <Navigate to="/" />
  }
  return children
}

function AppShell() {
  const [authOpen, setAuthOpen] = useState(false)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Header onOpenAuth={() => setAuthOpen(true)} />
        <Routes>
          <Route path="/" element={<Home onRequireAuth={() => setAuthOpen(true)} />} />
          <Route
            path="/recommended"
            element={
              <ProtectedRoute>
                <Recommended onRequireAuth={() => setAuthOpen(true)} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile onRequireAuth={() => setAuthOpen(true)} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-order"
            element={
              <ProtectedRoute>
                <CreateOrder onRequireAuth={() => setAuthOpen(true)} />
              </ProtectedRoute>
            }
          />
        </Routes>
        <AuthDialog open={authOpen} onClose={() => setAuthOpen(false)} />
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  )
}
