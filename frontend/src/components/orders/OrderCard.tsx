import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Stack,
  Button,
  Box,
  IconButton,
  Tooltip,
} from '@mui/material'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import VisibilityIcon from '@mui/icons-material/Visibility'
import type { Order } from '../../types'

interface OrderCardProps {
  order: Order
  onAction?: () => void
  actionLabel?: string
  onHide?: (id: number) => void
  onFavorite?: (id: number) => void
  isFavorite?: boolean
  isHidden?: boolean
  disabled?: boolean
  hideLabel?: string
  isOwner?: boolean
  onViewApplications?: () => void
}

export default function OrderCard({
  order,
  onAction,
  actionLabel = 'Откликнуться',
  onHide,
  onFavorite,
  isFavorite = false,
  isHidden = false,
  disabled,
  hideLabel = 'Скрыть',
  isOwner = false,
  onViewApplications
}: OrderCardProps) {
  return (
    <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={1}>
          <Box>
            <Typography variant="h6" component="div">
              {order.title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {order.profession?.name}
            </Typography>
          </Box>
          {order.budget !== null && (
            <Typography variant="subtitle1" color="primary" fontWeight={600} whiteSpace="nowrap">
              {order.budget} ₽
            </Typography>
          )}
        </Box>
        <Typography variant="body2" sx={{ mt: 1, mb: 1.5 }}>
          {order.description}
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          {order.tags?.map((tag) => (
            <Chip key={tag.id} label={tag.name} size="small" variant="outlined" />
          ))}
        </Stack>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 'auto' }}>
          Статус: {order.status} · {order.deadline ? `Дедлайн: ${new Date(order.deadline).toLocaleDateString()}` : `Создано: ${new Date(order.createdAt).toLocaleDateString()}`}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between', pt: 0 }}>
        {isOwner ? (
             <Button size="small" variant="contained" onClick={onViewApplications}>
                Отклики
             </Button>
        ) : (
            <Button size="small" variant="contained" onClick={onAction} disabled={disabled}>
              {actionLabel}
            </Button>
        )}
        <Box>
            {onFavorite && (
                <Tooltip title={isFavorite ? "Убрать из избранного" : "В избранное"}>
                    <IconButton size="small" onClick={() => onFavorite(order.id)} color={isFavorite ? "error" : "default"}>
                        {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                    </IconButton>
                </Tooltip>
            )}
            {onHide && (
                <Tooltip title={hideLabel}>
                    <IconButton size="small" onClick={() => onHide(order.id)}>
                        {isHidden ? <VisibilityIcon /> : <VisibilityOffIcon />}
                    </IconButton>
                </Tooltip>
            )}
        </Box>
      </CardActions>
    </Card>
  )
}
