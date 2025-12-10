import { useEffect, useState } from 'react'
import { Alert, Box, CircularProgress, Container, Typography } from '@mui/material'
import api from '../api/axios'
import type { Order, Profession } from '../types'
import OrderCard from '../components/orders/OrderCard'

interface HomeProps {
  onRequireAuth: () => void
}

export default function Home({ onRequireAuth }: HomeProps) {
  const [orders, setOrders] = useState<Order[]>([])
  const [hidden, setHidden] = useState<Set<number>>(new Set())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [professions, setProfessions] = useState<Profession[]>([])

  useEffect(() => {
    const load = async () => {
      try {
        const [ordersRes, professionsRes] = await Promise.all([
          api.get<Order[]>('/orders'),
          api.get<Profession[]>('/professions'),
        ])
        setOrders(ordersRes.data)
        setProfessions(professionsRes.data)
      } catch (e: any) {
        setError(e?.response?.data?.error || 'Не удалось загрузить заказы')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const visibleOrders = orders.filter((o) => !hidden.has(o.id))

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" flexDirection="column" gap={2}>
        <Typography variant="h4" fontWeight={700}>
          Лента заказов
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Профессий доступно: {professions.length}
        </Typography>
        {loading && (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        )}
        {error && <Alert severity="error">{error}</Alert>}
        {!loading && !error && visibleOrders.length === 0 && (
          <Alert severity="info">Пока нет заказов</Alert>
        )}
        <Box
          display="grid"
          gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }}
          gap={2}
        >
          {visibleOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onAction={onRequireAuth}
              actionLabel="Войти, чтобы откликнуться"
              onHide={(id) => setHidden(new Set(hidden).add(id))}
            />
          ))}
        </Box>
      </Box>
    </Container>
  )
}

