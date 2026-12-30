import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import {
  AppBar,
  Box,
  Button,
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

const ROSE = '#e11d48'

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
    : [{ to: '/', label: 'Bejelentkezés', icon: LoginRoundedIcon }]

  const handleLogout = () => {
    logout()
    closeMenu()
    navigate('/', { replace: true })
  }

  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: 'blur(18px) saturate(140%)' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: { xs: 60, md: 68 }, gap: 2 }}>
          <Stack
            component={RouterLink}
            to={isAuthenticated ? '/modules' : '/'}
            onClick={closeMenu}
            direction="row"
            spacing={1.25} sx={{ alignItems: 'center', textDecoration: 'none', color: 'text.primary', minWidth: 0 }}
          >
            <Box
              component="img"
              src="/favicon.svg"
              alt=""
              sx={{
                width: { xs: 42, md: 46 },
                height: { xs: 42, md: 46 },
                borderRadius: 3,
                display: 'block',
                flexShrink: 0,
                boxShadow: '0 4px 14px -4px rgba(79, 70, 229, 0.5)',
              }}
            />
            <Typography
              component="span"
              noWrap
              sx={{
                display: 'block',
                fontSize: { xs: '1.15rem', md: '1.25rem' },
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              Nyuszillak
            </Typography>
          </Stack>

          {/* Desktop navigation */}
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', display: { xs: 'none', md: 'flex' } }}>
            {navItems.map((item) => {
              const Icon = item.icon
              const active = pathname === item.to
              return (
                <Button
                  key={item.to}
                  component={RouterLink}
                  to={item.to}
                  startIcon={<Icon fontSize="small" />}
                  aria-current={active ? 'page' : undefined}
                  sx={{
                    py: 0.9,
                    px: 1.75,
                    color: active ? 'text.primary' : 'text.secondary',
                    bgcolor: active ? 'rgba(99, 102, 241, 0.12)' : 'transparent',
                    '&:hover': { color: 'text.primary', bgcolor: 'rgba(99, 102, 241, 0.07)' },
                  }}
                >
                  {item.label}
                </Button>
              )
            })}
            {isAuthenticated && (
              <Button
                onClick={handleLogout}
                startIcon={<LogoutRoundedIcon fontSize="small" />}
                sx={{
                  py: 0.9,
                  px: 1.75,
                  ml: 0.5,
                  color: ROSE,
                  '&:hover': { bgcolor: 'rgba(225, 29, 72, 0.08)' },
                }}
              >
                Kijelentkezés
              </Button>
            )}
          </Stack>

          {/* Mobile menu button */}
          <IconButton
            aria-label={menuOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            sx={{
              display: { xs: 'inline-flex', md: 'none' },
              width: 44,
              height: 44,
              borderRadius: 3,
              border: '1px solid',
              borderColor: menuOpen ? 'primary.light' : 'divider',
              bgcolor: menuOpen ? 'rgba(99, 102, 241, 0.12)' : 'rgba(255, 255, 255, 0.7)',
              color: 'text.primary',
              transition: 'background-color 0.2s ease, border-color 0.2s ease',
            }}
          >
            {menuOpen ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
          </IconButton>
        </Toolbar>

        <Collapse in={menuOpen} timeout={250} unmountOnExit sx={{ display: { md: 'none' } }}>
          <Box
            sx={{
              pb: 2,
              '@keyframes menuDrop': {
                from: { opacity: 0, transform: 'translateY(-6px)' },
                to: { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            <Divider sx={{ mb: 1.25 }} />
            <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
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
                      py: 1.25,
                      animation: `menuDrop 220ms ease ${idx * 50}ms both`,
                      '&.Mui-selected': {
                        bgcolor: 'rgba(99, 102, 241, 0.12)',
                        color: 'primary.dark',
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}>
                      <Icon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={item.label} slotProps={{ primary: { fontWeight: 600, fontSize: 15 } }} />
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
                      py: 1.25,
                      color: ROSE,
                      animation: `menuDrop 220ms ease ${navItems.length * 50}ms both`,
                      '&:hover': { bgcolor: 'rgba(225, 29, 72, 0.08)' },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}>
                      <LogoutRoundedIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Kijelentkezés" slotProps={{ primary: { fontWeight: 600, fontSize: 15 } }} />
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
