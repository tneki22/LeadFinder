import {
  Alert,
  Box,
  Button,
  Container,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import api from '../api/axios'
import type { Profession, Tag } from '../types'
import { useAuth } from '../context/AuthContext'

interface CreateOrderProps {
  onRequireAuth: () => void
}

export default function CreateOrder({ onRequireAuth }: CreateOrderProps) {
  const { user } = useAuth()
  const [professions, setProfessions] = useState<Profession[]>([])
  const [tags, setTags] = useState<Tag[]>([])
  const [professionId, setProfessionId] = useState<number | ''>('')
  const [tagIds, setTagIds] = useState<number[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [budget, setBudget] = useState('')
  const [deadline, setDeadline] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<Profession[]>('/professions')
        setProfessions(res.data)
      } catch (e: any) {
        setError(e?.response?.data?.error || 'Не удалось загрузить профессии')
      }
    }
    load()
  }, [])

  const handleProfessionChange = async (value: number) => {
    setProfessionId(value)
    try {
      const res = await api.get<Tag[]>(`/professions/${value}/tags`)
      setTags(res.data)
    } catch {
      setTags([])
    }
  }

  const toggleTag = (id: number) => {
    setTagIds((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]))
  }

  const handleSubmit = async () => {
    setError(null)
    setMessage(null)

    if (user?.role === 'FREELANCER') {
      setError('Измените роль на заказчика чтобы разместить заказ!')
      return
    }

    setSaving(true)
    try {
      await api.post('/orders', {
        professionId: professionId || null,
        title,
        description,
        budget: budget ? Number(budget) : null,
        deadline: deadline || null,
        tagIds,
      })
      setMessage('Заказ опубликован')
      setTitle('')
      setDescription('')
      setBudget('')
      setDeadline('')
      setTagIds([])
    } catch (e: any) {
      if (e?.response?.status === 401) {
        onRequireAuth()
      } else if (e?.response?.status === 403) {
        setError('Измените роль на заказчика чтобы разместить заказ!')
      } else {
        setError(e?.response?.data?.error || 'Не удалось создать заказ (нужна роль заказчика)')
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Разместить заказ
      </Typography>

      <Stack spacing={2}>
        {user?.role === 'FREELANCER' && (
          <Alert severity="info">Измените роль на заказчика чтобы разместить заказ!</Alert>
        )}
        <TextField
          label="Заголовок"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
        />
        <TextField
          label="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          fullWidth
          multiline
          minRows={4}
        />
        <TextField
          select
          label="Профессия"
          value={professionId}
          onChange={(e) => handleProfessionChange(Number(e.target.value))}
          fullWidth
        >
          <MenuItem value="">Не выбрано</MenuItem>
          {professions.map((p) => (
            <MenuItem key={p.id} value={p.id}>
              {p.name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Бюджет (₽)"
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          fullWidth
        />
        <TextField
          label="Дедлайн"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          fullWidth
        />
        <Box>
          <Typography variant="subtitle1" mb={1}>
            Теги
          </Typography>
          <Box display="flex" flexWrap="wrap" gap={1}>
            {tags.map((tag) => (
              <Button
                key={tag.id}
                size="small"
                variant={tagIds.includes(tag.id) ? 'contained' : 'outlined'}
                onClick={() => toggleTag(tag.id)}
              >
                {tag.name}
              </Button>
            ))}
            {tags.length === 0 && (
              <Typography variant="body2" color="text.secondary">
                Выберите профессию, чтобы увидеть теги
              </Typography>
            )}
          </Box>
        </Box>

        {message && <Alert severity="success">{message}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}

        <Box display="flex" justifyContent="flex-end">
          <Button variant="contained" onClick={handleSubmit} disabled={saving || user?.role === 'FREELANCER'}>
            Опубликовать заказ
          </Button>
        </Box>
      </Stack>
    </Container>
  )
}

