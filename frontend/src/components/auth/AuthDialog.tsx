import {
  Dialog,
  DialogTitle,
  DialogContent,
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
  Stack,
  Alert,
  MenuItem,
} from '@mui/material'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import api from '../../api/axios'
import type { Role } from '../../types'

interface AuthDialogProps {
  open: boolean
  onClose: () => void
}

export default function AuthDialog({ open, onClose }: AuthDialogProps) {
  const { login } = useAuth()
  const [tab, setTab] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [role, setRole] = useState<Role>('FREELANCER')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const resetForm = () => {
    setEmail('')
    setPassword('')
    setDisplayName('')
    setError(null)
  }

  const handleClose = () => {
    if (loading) return
    resetForm()
    onClose()
  }

  const handleSubmit = async () => {
    setError(null)
    setLoading(true)
    try {
      if (tab === 'login') {
        const { data } = await api.post('/auth/login', { email, password })
        login(data.token)
      } else {
        const { data } = await api.post('/auth/register', { 
            email, 
            password, 
            displayName, 
            role 
        })
        login(data.token, role)
      }
      handleClose()
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Не удалось выполнить запрос')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>{tab === 'login' ? 'Войти' : 'Регистрация'}</DialogTitle>
      <DialogContent>
        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          aria-label="auth tabs"
          sx={{ mb: 2 }}
        >
          <Tab label="Вход" value="login" />
          <Tab label="Регистрация" value="register" />
        </Tabs>

        <Stack spacing={2}>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
          />
          <TextField
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
          />
          {tab === 'register' && (
            <>
                <TextField
                    label="Никнейм / Имя"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    fullWidth
                />
                <TextField
                  select
                  label="Роль"
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  fullWidth
                >
                  <MenuItem value="FREELANCER">Фрилансер</MenuItem>
                  <MenuItem value="CUSTOMER">Заказчик</MenuItem>
                </TextField>
            </>
          )}
          {error && <Alert severity="error">{error}</Alert>}
          <Box display="flex" justifyContent="flex-end" gap={1}>
            <Button onClick={handleClose} disabled={loading}>
              Отмена
            </Button>
            <Button variant="contained" onClick={handleSubmit} disabled={loading}>
              {tab === 'login' ? 'Войти' : 'Зарегистрироваться'}
            </Button>
          </Box>
        </Stack>
      </DialogContent>
    </Dialog>
  )
}
