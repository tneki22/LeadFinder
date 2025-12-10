import { useEffect, useState } from 'react'
import { Alert, Box, CircularProgress, Container, Typography, Button } from '@mui/material'
import api from '../api/axios'
import type { Order } from '../types'
import OrderCard from '../components/orders/OrderCard'
import { useAuth } from '../context/AuthContext'

interface RecommendedProps {
  onRequireAuth: () => void
}

export default function Recommended({ onRequireAuth }: RecommendedProps) {
  const { isAuthenticated } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get<Order[]>('/freelancers/me/orders/recommended')
        setOrders(data)
      } catch (e: any) {
        setError(e?.response?.data?.error || 'Не удалось загрузить рекомендации')
      } finally {
        setLoading(false)
      }
    }
    if (isAuthenticated) {
      load()
    } else {
      setLoading(false)
    }
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert
          severity="info"
          action={
            <Button color="inherit" size="small" onClick={onRequireAuth}>
              Войти
            </Button>
          }
        >
          Авторизуйтесь, чтобы увидеть персональные рекомендации
        </Alert>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} mb={2}>
        Подходящие мне заказы
      </Typography>
      {loading && (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      )}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !error && orders.length === 0 && (
        <Alert severity="info">Пока нет рекомендаций. Заполните профиль и теги.</Alert>
      )}
      <Box display="grid" gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }} gap={2}>
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} onAction={() => {}} actionLabel="Откликнуться" />
        ))}
      </Box>
    </Container>
  )
}

