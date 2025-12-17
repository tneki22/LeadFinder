import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemText,
  Typography,
  CircularProgress,
  Box,
  Divider,
  Avatar
} from '@mui/material'
import { useEffect, useState } from 'react'
import api from '../../api/axios'

interface Application {
  id: number
  orderId: number
  freelancerId: number
  freelancerName: string
  freelancerProfession: string
  message: string
  createdAt: string
}

interface ViewApplicationsDialogProps {
  open: boolean
  onClose: () => void
  orderId: number | null
}

export default function ViewApplicationsDialog({
  open,
  onClose,
  orderId,
}: ViewApplicationsDialogProps) {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (open && orderId) {
      setLoading(true)
      setError(null)
      api.get<Application[]>(`/applications/orders/${orderId}`)
        .then((res) => setApplications(res.data))
        .catch((err) => {
            console.error(err)
            setError('Не удалось загрузить отклики')
        })
        .finally(() => setLoading(false))
    }
  }, [open, orderId])

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Отклики на заказ</DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        ) : error ? (
            <Typography color="error" align="center">{error}</Typography>
        ) : applications.length === 0 ? (
          <Typography color="text.secondary" align="center" py={2}>
            Пока нет откликов
          </Typography>
        ) : (
          <List>
            {applications.map((app, index) => (
              <Box key={app.id}>
                <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                  <Avatar sx={{ mr: 2 }}>{app.freelancerName?.charAt(0) || 'F'}</Avatar>
                  <ListItemText
                    primary={
                        <Box display="flex" justifyContent="space-between">
                            <Typography variant="subtitle1" fontWeight="bold">
                                {app.freelancerName || 'Freelancer'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {new Date(app.createdAt).toLocaleDateString()}
                            </Typography>
                        </Box>
                    }
                    secondary={
                      <>
                        <Typography component="span" variant="body2" color="primary" display="block">
                          {app.freelancerProfession}
                        </Typography>
                        <Typography
                          component="span"
                          variant="body2"
                          color="text.primary"
                          sx={{ display: 'block', mt: 1, whiteSpace: 'pre-wrap' }}
                        >
                          {app.message}
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
                {index < applications.length - 1 && <Divider component="li" />}
              </Box>
            ))}
          </List>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Закрыть</Button>
      </DialogActions>
    </Dialog>
  )
}

