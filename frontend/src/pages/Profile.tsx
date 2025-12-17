import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { type ChangeEvent, useEffect, useMemo, useState } from 'react'
import api from '../api/axios'
import type { Profession, Tag, FreelancerProfile } from '../types'
import { useAuth } from '../context/AuthContext'

interface ProfileProps {
  onRequireAuth: () => void
}

interface CustomerProfile {
    id: number
    name: string
    contacts: string
}

interface Application {
    id: number
    orderId: number
    orderTitle?: string
    message: string
    createdAt: string
}

export default function Profile({ onRequireAuth }: ProfileProps) {
  const { user, login, logout } = useAuth()
  const [professions, setProfessions] = useState<Profession[]>([])
  const [tags, setTags] = useState<Tag[]>([])
  const [selectedTags, setSelectedTags] = useState<number[]>([])
  const [professionId, setProfessionId] = useState<number | ''>('')
  const [displayName, setDisplayName] = useState('')
  const [bio, setBio] = useState('')
  const [contacts, setContacts] = useState('')
  const [myApplications, setMyApplications] = useState<Application[]>([])
  
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        if (user?.role === 'CUSTOMER') {
            const res = await api.get<CustomerProfile>('/customers/me')
            setDisplayName(res.data.name || '')
            setContacts(res.data.contacts || '')
        } else {
            const [profRes, profileRes, appsRes] = await Promise.all([
              api.get<Profession[]>('/professions'),
              api.get<FreelancerProfile>('/freelancers/me'),
              api.get<Application[]>('/applications/me')
            ])
            setProfessions(profRes.data)
            setMyApplications(appsRes.data)
            setDisplayName(profileRes.data.displayName || '')
            setBio(profileRes.data.bio || '')
            setProfessionId(profileRes.data.profession?.id ?? '')
            setSelectedTags(profileRes.data.tags?.map((t: Tag) => t.id) ?? [])
            if (profileRes.data.profession?.id) {
              const tagRes = await api.get<Tag[]>(`/professions/${profileRes.data.profession.id}/tags`)
              setTags(tagRes.data)
            }
        }
      } catch (e: any) {
        if (e?.response?.status === 401 || e?.response?.status === 403) {
            logout()
            onRequireAuth()
        } else {
            setError(e?.response?.data?.error || 'Не удалось загрузить профиль')
        }
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [user?.role])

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
    setSelectedTags((prev: number[]) => (prev.includes(id) ? prev.filter((t: number) => t !== id) : [...prev, id]))
  }

  const handleSave = async () => {
    setSaving(true)
    setError(null)
    setMessage(null)
    try {
      if (user?.role === 'CUSTOMER') {
          await api.put('/customers/me', {
              name: displayName,
              contacts
          })
      } else {
          await api.put('/freelancers/me', {
            displayName,
            bio,
            professionId: professionId || null,
            tagIds: selectedTags,
          })
      }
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

  const handleSwitchRole = async () => {
      try {
          const { data } = await api.post('/users/switch-role')
          // New token contains updated role; updating token is enough to re-render and reload profile data.
          login(data.token)
      } catch (e) {
          console.error(e)
          setError('Не удалось сменить роль')
      }
  }

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight={700}>
            Профиль {user?.role === 'CUSTOMER' ? '(Заказчик)' : '(Фрилансер)'}
        </Typography>
        <Button variant="outlined" onClick={handleSwitchRole}>
            Переключиться на {user?.role === 'FREELANCER' ? 'Заказчика' : 'Фрилансера'}
        </Button>
      </Box>

      <Stack spacing={2}>
        <TextField
          label={user?.role === 'CUSTOMER' ? "Название / Имя" : "Имя / никнейм"}
          value={displayName}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setDisplayName(e.target.value)}
          fullWidth
        />
        
        {user?.role === 'CUSTOMER' ? (
            <TextField
              label="Контактные данные"
              value={contacts}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setContacts(e.target.value)}
              multiline
              minRows={3}
              fullWidth
            />
        ) : (
            <>
                <TextField
                  label="О себе"
                  value={bio}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setBio(e.target.value)}
                  multiline
                  minRows={3}
                  fullWidth
                />
                <TextField
                  select
                  label="Профессия"
                  value={professionId}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => handleProfessionChange(Number(e.target.value))}
                  fullWidth
                >
                  <MenuItem value="">Не выбрано</MenuItem>
                  {professions.map((p: Profession) => (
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
                    {availableTags.map((tag: Tag) => (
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
            </>
        )}

        {message && <Alert severity="success">{message}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}

        <Box display="flex" justifyContent="flex-end" gap={1}>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            Сохранить
          </Button>
        </Box>
        
        {user?.role === 'FREELANCER' && (
            <Box mt={4}>
                <Typography variant="h5" mb={2}>Мои отклики</Typography>
                {myApplications.length === 0 ? (
                    <Typography color="text.secondary">Вы пока не откликались на заказы</Typography>
                ) : (
                    <List>
                        {myApplications.map((app: Application) => (
                            <ListItem key={app.id} divider>
                                <ListItemText
                                    primary={app.orderTitle || `Заказ #${app.orderId}`}
                                    secondary={`Сообщение: ${app.message} (${new Date(app.createdAt).toLocaleDateString()})`}
                                />
                            </ListItem>
                        ))}
                    </List>
                )}
            </Box>
        )}
      </Stack>
    </Container>
  )
}
