import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Avatar from '@mui/material/Avatar'
import { useState, type MouseEvent } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

interface HeaderProps {
  onOpenAuth: () => void
}

export default function Header({ onOpenAuth }: HeaderProps) {
  const { isAuthenticated, logout, user } = useAuth()
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const navigate = useNavigate()

  const handleMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => setAnchorEl(null)

  const handleLogout = () => {
    logout()
    handleClose()
    navigate('/')
  }

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar sx={{ display: 'flex', gap: 2 }}>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ textDecoration: 'none', color: 'inherit', fontWeight: 700 }}
        >
          LeadFinder
        </Typography>
        <Button component={RouterLink} to="/" color="primary">
          Найти заказ
        </Button>
        <Button component={RouterLink} to="/create-order" color="primary">
          Разместить заказ
        </Button>
        <Box sx={{ flexGrow: 1 }} />
        {!isAuthenticated && (
          <>
            <Button variant="text" onClick={onOpenAuth}>
              Войти
            </Button>
            <Button variant="contained" onClick={onOpenAuth}>
              Регистрация
            </Button>
          </>
        )}
        {isAuthenticated && (
          <>
            <Button component={RouterLink} to="/recommended" color="primary">
              Подходящие мне
            </Button>
            <IconButton onClick={handleMenu} color="primary">
              <Avatar sx={{ width: 32, height: 32 }}>
                {user?.email ? user.email[0].toUpperCase() : 'U'}
              </Avatar>
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
              <MenuItem component={RouterLink} to="/profile" onClick={handleClose}>
                Профиль
              </MenuItem>
              <MenuItem onClick={handleLogout}>Выход</MenuItem>
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  )
}

