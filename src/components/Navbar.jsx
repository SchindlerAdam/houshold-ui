import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import {
  AppBar,
  Box,
  Collapse,
  Container,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import LoginRoundedIcon from '@mui/icons-material/LoginRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import { useAuth } from '../auth/AuthContext'

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const navItems = isAuthenticated
    ? [
        { to: '/modules', label: 'Szolgáltatások', icon: GridViewRoundedIcon },
        { to: '/profile', label: 'Profil', icon: PersonRoundedIcon },
      ]
    : [{ to: '/', label: 'Bejelentkezés / Regisztráció', icon: LoginRoundedIcon }]

  const handleLogout = () => {
    logout()
    closeMenu()
    navigate('/', { replace: true })
  }

  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: 'blur(16px)' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: 68 }}>
          <Stack
            component={RouterLink}
            to={isAuthenticated ? '/modules' : '/'}
            onClick={closeMenu}
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{ textDecoration: 'none', color: 'text.primary' }}
          >
            <Box
              component="img"
              src="/favicon.svg"
              alt="Nyuszillak"
              sx={{
                width: 40,
                height: 40,
                borderRadius: 3,
                display: 'block',
                flexShrink: 0,
                boxShadow: '0 6px 18px rgba(99, 102, 241, 0.28)',
              }}
            />
            <Typography
              variant="subtitle1"
              fontWeight={700}
              letterSpacing="-0.01em"
              sx={{ lineHeight: 1, display: 'flex', alignItems: 'center' }}
            >
              Nyuszillak
            </Typography>
          </Stack>

          <IconButton
            aria-label={menuOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            sx={{
              width: 44,
              height: 44,
              borderRadius: 3,
              border: '1px solid',
              borderColor: menuOpen ? 'secondary.main' : 'divider',
              background: menuOpen
                ? 'linear-gradient(135deg, rgba(129,140,248,0.25), rgba(45,212,191,0.2))'
                : 'rgba(18, 27, 56, 0.72)',
              color: 'text.primary',
              transition:
                'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s ease, border-color 0.2s ease',
              transform: menuOpen ? 'rotate(90deg)' : 'rotate(0deg)',
            }}
          >
            {menuOpen ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
          </IconButton>
        </Toolbar>

        <Collapse in={menuOpen} timeout={300} unmountOnExit>
          <Box
            sx={{
              pb: 2,
              pt: 0.5,
              '@keyframes menuDrop': {
                from: { opacity: 0, transform: 'translateY(-8px)' },
                to: { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            <Divider sx={{ mb: 1.25 }} />
            <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.6 }}>
              {navItems.map((item, idx) => {
                const Icon = item.icon
                const active = pathname === item.to
                return (
                  <ListItemButton
                    key={item.to}
                    component={RouterLink}
                    to={item.to}
                    onClick={closeMenu}
                    selected={active}
                    sx={{
                      borderRadius: 3,
                      py: 1.15,
                      animation: `menuDrop 240ms ease ${idx * 55}ms both`,
                      '&.Mui-selected': {
                        background:
                          'linear-gradient(135deg, rgba(129,140,248,0.22), rgba(45,212,191,0.16))',
                        color: '#a5b4fc',
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}>
                      <Icon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{ fontWeight: 600, fontSize: 14.5 }}
                    />
                  </ListItemButton>
                )
              })}

              {isAuthenticated && (
                <>
                  <Divider sx={{ my: 0.75 }} />
                  <ListItemButton
                    onClick={handleLogout}
                    sx={{
                      borderRadius: 3,
                      py: 1.15,
                      color: '#fda4af',
                      animation: `menuDrop 260ms ease ${navItems.length * 55}ms both`,
                      '&:hover': {
                        bgcolor: 'rgba(251, 113, 133, 0.1)',
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}>
                      <LogoutRoundedIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Kijelentkezés"
                      primaryTypographyProps={{ fontWeight: 600, fontSize: 14.5 }}
                    />
                  </ListItemButton>
                </>
              )}
            </List>
          </Box>
        </Collapse>
      </Container>
    </AppBar>
  )
}