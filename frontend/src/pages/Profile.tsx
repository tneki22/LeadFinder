import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import api from '../api/axios'
import type { Profession, Tag, FreelancerProfile } from '../types'

interface ProfileProps {
  onRequireAuth: () => void
}

export default function Profile({ onRequireAuth }: ProfileProps) {
  const [profile, setProfile] = useState<FreelancerProfile | null>(null)
  const [professions, setProfessions] = useState<Profession[]>([])
  const [tags, setTags] = useState<Tag[]>([])
  const [selectedTags, setSelectedTags] = useState<number[]>([])
  const [professionId, setProfessionId] = useState<number | ''>('')
  const [displayName, setDisplayName] = useState('')
  const [bio, setBio] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const [profRes, profileRes] = await Promise.all([
          api.get<Profession[]>('/professions'),
          api.get<FreelancerProfile>('/freelancers/me'),
        ])
        setProfessions(profRes.data)
        setProfile(profileRes.data)
        setDisplayName(profileRes.data.displayName || '')
        setBio(profileRes.data.bio || '')
        setProfessionId(profileRes.data.profession?.id ?? '')
        setSelectedTags(profileRes.data.tags?.map((t) => t.id) ?? [])
        if (profileRes.data.profession?.id) {
          const tagRes = await api.get<Tag[]>(`/professions/${profileRes.data.profession.id}/tags`)
          setTags(tagRes.data)
        }
      } catch (e: any) {
        setError(e?.response?.data?.error || 'Не удалось загрузить профиль')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const availableTags = useMemo(() => tags, [tags])

  const handleProfessionChange = async (value: number) => {
    setProfessionId(value)
    try {
      const res = await api.get<Tag[]>(`/professions/${value}/tags`)
      setTags(res.data)
      setSelectedTags([])
    } catch {
      setTags([])
    }
  }

  const toggleTag = (id: number) => {
    setSelectedTags((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]))
  }

  const handleSave = async () => {
    setSaving(true)
    setError(null)
    setMessage(null)
    try {
      await api.put('/freelancers/me', {
        displayName,
        bio,
        professionId: professionId || null,
        tagIds: selectedTags,
      })
      setMessage('Профиль обновлён')
    } catch (e: any) {
      if (e?.response?.status === 401) {
        onRequireAuth()
      } else {
        setError(e?.response?.data?.error || 'Не удалось сохранить')
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    )
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    )
  }

  if (!profile) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="info">Профиль не найден</Alert>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Профиль фрилансера
      </Typography>
      <Stack spacing={2}>
        <TextField
          label="Имя / никнейм"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          fullWidth
        />
        <TextField
          label="О себе"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          multiline
          minRows={3}
          fullWidth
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

        <Box>
          <Typography variant="subtitle1" mb={1}>
            Теги / скиллы
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {availableTags.map((tag) => (
              <Chip
                key={tag.id}
                label={tag.name}
                color={selectedTags.includes(tag.id) ? 'primary' : 'default'}
                variant={selectedTags.includes(tag.id) ? 'filled' : 'outlined'}
                onClick={() => toggleTag(tag.id)}
                sx={{ mb: 1 }}
              />
            ))}
            {availableTags.length === 0 && (
              <Typography variant="body2" color="text.secondary">
                Выберите профессию, чтобы увидеть теги
              </Typography>
            )}
          </Stack>
        </Box>

        {message && <Alert severity="success">{message}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}

        <Box display="flex" justifyContent="flex-end" gap={1}>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            Сохранить
          </Button>
        </Box>
      </Stack>
    </Container>
  )
}

