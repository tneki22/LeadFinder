import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from '@mui/material'

interface ApplyDialogProps {
  open: boolean
  defaultMessage?: string
  onClose: () => void
  onSubmit: (message: string) => Promise<void> | void
}

export default function ApplyDialog({ open, defaultMessage, onClose, onSubmit }: ApplyDialogProps) {
  const [message, setMessage] = useState(defaultMessage || '')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    await onSubmit(message)
    setLoading(false)
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Отклик на заказ</DialogTitle>
      <DialogContent>
        <TextField
          label="Сообщение"
          multiline
          minRows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          fullWidth
          margin="normal"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Отмена
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={loading}>
          Отправить
        </Button>
      </DialogActions>
    </Dialog>
  )
}

