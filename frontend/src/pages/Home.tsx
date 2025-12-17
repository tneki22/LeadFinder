import { useEffect, useState, useCallback } from 'react'
import {
    Alert,
    Box,
    CircularProgress,
    Container,
    Typography,
    TextField,
    MenuItem,
    Tabs,
    Tab,
    Stack,
    Chip
} from '@mui/material'
import Snackbar from '@mui/material/Snackbar'
import api from '../api/axios'
import type { Order, Profession, Tag } from '../types'
import OrderCard from '../components/orders/OrderCard'
import { useAuth } from '../context/AuthContext'
import ApplyDialog from '../components/orders/ApplyDialog'
import ViewApplicationsDialog from '../components/orders/ViewApplicationsDialog'

interface HomeProps {
  onRequireAuth: () => void
}

export default function Home({ onRequireAuth }: HomeProps) {
  const { isAuthenticated, user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const [hidden, setHidden] = useState<Set<number>>(new Set()) // Local hidden state + synced with backend
  
  const [professions, setProfessions] = useState<Profession[]>([])
  const [tags, setTags] = useState<Tag[]>([])
  
  // Filters
  const [selectedProfession, setSelectedProfession] = useState<number | ''>('')
  const [selectedTags, setSelectedTags] = useState<number[]>([])
  const [tabValue, setTabValue] = useState(0) // 0: All, 1: Favorites, 2: Hidden

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [applyOpen, setApplyOpen] = useState(false)
  const [applyOrderId, setApplyOrderId] = useState<number | null>(null)
  const [applyDefaultMessage, setApplyDefaultMessage] = useState('')
  const [viewAppsOpen, setViewAppsOpen] = useState(false)
  const [viewAppsOrderId, setViewAppsOrderId] = useState<number | null>(null)
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' })

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    try {
        const params: any = {}
        if (selectedProfession) params.professionId = selectedProfession
        if (selectedTags.length > 0) params.tagIds = selectedTags.join(',')

        const { data } = await api.get<Order[]>('/orders', { params })
        setOrders(data)
    } catch (e) {
        console.error(e)
        setError('Не удалось загрузить заказы')
    } finally {
        setLoading(false)
    }
  }, [selectedProfession, selectedTags])

  const fetchMetadata = async () => {
      try {
          const [profRes, favRes, hiddenRes] = await Promise.all([
              api.get<Profession[]>('/professions'),
              isAuthenticated ? api.get<Order[]>('/orders/favorites') : Promise.resolve({ data: [] }),
              isAuthenticated ? api.get<Order[]>('/orders/hidden') : Promise.resolve({ data: [] })
          ])
          setProfessions(profRes.data)
          if (isAuthenticated) {
              setFavorites(new Set(favRes.data.map((o: Order) => o.id)))
              setHidden(new Set(hiddenRes.data.map((o: Order) => o.id)))
          }
      } catch (e) {
          console.error(e)
      }
  }

  useEffect(() => {
    fetchMetadata()
  }, [isAuthenticated])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  // Load tags when profession changes
  useEffect(() => {
      if (selectedProfession) {
          api.get<Tag[]>(`/professions/${selectedProfession}/tags`)
             .then(res => setTags(res.data))
             .catch(() => setTags([]))
      } else {
          setTags([])
      }
  }, [selectedProfession])

  const handleAction = (orderId: number) => {
    if (!isAuthenticated) return onRequireAuth()
    const order = orders.find(o => o.id === orderId)
    if (!order) return
    // Block for customers or owner
    if (user?.role === 'CUSTOMER') return
    if (user?.id && order.customerUserId === user.id) return
    setApplyOrderId(orderId)
    setApplyDefaultMessage(`Здравствуйте! Заинтересован в заказе "${order.title}".`)
    setApplyOpen(true)
  }
  
  const handleViewApplications = (orderId: number) => {
      setViewAppsOrderId(orderId)
      setViewAppsOpen(true)
  }

  const handleSubmitApply = async (message: string) => {
    if (!applyOrderId) return
    try {
      await api.post(`/applications/orders/${applyOrderId}`, { message })
      setSnackbar({ open: true, message: 'Отклик отправлен', severity: 'success' })
    } catch (e: any) {
      const msg = e?.response?.data?.error || 'Не удалось отправить отклик'
      setSnackbar({ open: true, message: msg, severity: 'error' })
    }
  }

  const handleFavorite = async (id: number) => {
      if (!isAuthenticated) return onRequireAuth()
      try {
          await api.post(`/orders/${id}/favorite`)
          setFavorites(prev => {
              const newSet = new Set(prev)
              if (newSet.has(id)) newSet.delete(id)
              else newSet.add(id)
              return newSet
          })
      } catch (e) {
          console.error(e)
      }
  }

  const handleHide = async (id: number) => {
      if (!isAuthenticated) return onRequireAuth()
      try {
          await api.post(`/orders/${id}/hide`)
          setHidden(prev => new Set(prev).add(id))
      } catch (e) {
          console.error(e)
      }
  }

  const handleUnhide = async (id: number) => {
      if (!isAuthenticated) return onRequireAuth()
      try {
          await api.delete(`/orders/${id}/hide`)
          setHidden(prev => {
              const next = new Set(prev)
              next.delete(id)
              return next
          })
      } catch (e) {
          console.error(e)
      }
  }
  
  const toggleFilterTag = (id: number) => {
      setSelectedTags(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id])
  }

  const displayedOrders = orders.filter(o => {
      if (tabValue === 2) return hidden.has(o.id)
      if (hidden.has(o.id)) return false
      if (tabValue === 1 && !favorites.has(o.id)) return false
      return true
  })

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} mb={2}>
        Лента заказов
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 2 }}>
            <TextField
                select
                label="Профессия"
                value={selectedProfession}
                onChange={(e) => {
                    setSelectedProfession(Number(e.target.value) || '')
                    setSelectedTags([])
                }}
                sx={{ minWidth: 200 }}
            >
                <MenuItem value="">Все профессии</MenuItem>
                {professions.map(p => (
                    <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>
                ))}
            </TextField>
            {tags.length > 0 && (
                <Box display="flex" flexWrap="wrap" gap={1} alignItems="center">
                    {tags.map(tag => (
                        <Chip
                            key={tag.id}
                            label={tag.name}
                            onClick={() => toggleFilterTag(tag.id)}
                            color={selectedTags.includes(tag.id) ? "primary" : "default"}
                            variant={selectedTags.includes(tag.id) ? "filled" : "outlined"}
                            clickable
                        />
                    ))}
                </Box>
            )}
        </Stack>
        
        {isAuthenticated && (
            <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ mb: 2 }}>
                <Tab label="Все заказы" />
                <Tab label="Избранное" />
                <Tab label="Скрытые" />
            </Tabs>
        )}
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      )}
      
      {error && <Alert severity="error">{error}</Alert>}
      
      {!loading && !error && displayedOrders.length === 0 && (
        <Alert severity="info">
            {tabValue === 1 ? 'В избранном пока пусто' : 'Заказов не найдено'}
        </Alert>
      )}

      <Box
        display="grid"
        gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }}
        gap={2}
      >
        {displayedOrders.map((order) => (
          <OrderCard
            key={order.id}
            order={order}
            onAction={() => handleAction(order.id)}
            actionLabel={isAuthenticated ? (user?.role === 'CUSTOMER' ? "Только для фрилансеров" : "Откликнуться") : "Войти, чтобы откликнуться"}
            onHide={hidden.has(order.id) ? () => handleUnhide(order.id) : () => handleHide(order.id)}
            hideLabel={hidden.has(order.id) ? "Вернуть из скрытых" : "Скрыть заказ"}
            isHidden={hidden.has(order.id)}
            onFavorite={() => handleFavorite(order.id)}
            isFavorite={favorites.has(order.id)}
            isOwner={user?.id !== undefined && order.customerUserId === user.id}
            onViewApplications={() => handleViewApplications(order.id)}
          />
        ))}
      </Box>

      <ApplyDialog
        open={applyOpen}
        defaultMessage={applyDefaultMessage}
        onClose={() => setApplyOpen(false)}
        onSubmit={handleSubmitApply}
      />
      <ViewApplicationsDialog
        open={viewAppsOpen}
        orderId={viewAppsOrderId}
        onClose={() => setViewAppsOpen(false)}
      />
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  )
}
