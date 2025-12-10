import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Stack,
  Button,
  Box,
} from '@mui/material'
import type { Order } from '../../types'

interface OrderCardProps {
  order: Order
  onAction?: () => void
  actionLabel?: string
  onHide?: (id: number) => void
  disabled?: boolean
}

export default function OrderCard({
  order,
  onAction,
  actionLabel = 'Откликнуться',
  onHide,
  disabled,
}: OrderCardProps) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={1}>
          <Box>
            <Typography variant="h6">{order.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {order.profession?.name}
            </Typography>
          </Box>
          {order.budget !== null && (
            <Typography variant="subtitle1" color="primary" fontWeight={600}>
              {order.budget} ₽
            </Typography>
          )}
        </Box>
        <Typography variant="body2" sx={{ mt: 1, mb: 1.5 }}>
          {order.description}
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {order.tags?.map((tag) => (
            <Chip key={tag.id} label={tag.name} size="small" />
          ))}
        </Stack>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
          Статус: {order.status} · Опубликовано: {new Date(order.createdAt).toLocaleDateString()}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between' }}>
        <Button size="small" variant="contained" onClick={onAction} disabled={disabled}>
          {actionLabel}
        </Button>
        {onHide && (
          <Button size="small" onClick={() => onHide(order.id)}>
            Скрыть
          </Button>
        )}
      </CardActions>
    </Card>
  )
}

