import { useNavigate } from 'react-router-dom'
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Stack,
  Typography,
} from '@mui/material'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import { useAuth } from '../auth/AuthContext'

function formatExpiry(exp) {
  if (!exp) return 'Ismeretlen'
  return new Date(exp * 1000).toLocaleString('hu-HU', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function ProfileRow({ label, value }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'center' },
        gap: 0.75,
        py: 1.25,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant="body2"
        fontWeight={600}
        sx={{
          wordBreak: 'break-word',
          textAlign: { xs: 'left', sm: 'right' },
        }}
      >
        {value}
      </Typography>
    </Box>
  )
}

export default function ProfilePage({ notify }) {
  const { userEmail, userId, claims, logout } = useAuth()
  const navigate = useNavigate()

  const fullName = [claims?.last_name, claims?.first_name].filter(Boolean).join(' ')
  const avatarLetter = (fullName || userEmail || 'N').charAt(0).toUpperCase()

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1)
    else navigate('/modules', { replace: true })
  }

  const handleLogout = () => {
    logout()
    notify?.('success', 'Sikeresen kijelentkeztél.')
    navigate('/', { replace: true })
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, sm: 6 } }}>
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 5,
        }}
      >
        <Button
          startIcon={<ArrowBackRoundedIcon />}
          onClick={handleBack}
          size="small"
          color="inherit"
          sx={{
            position: 'absolute',
            left: 0,
            color: 'text.secondary',
            borderRadius: 3,
            px: 1.5,
            '&:hover': { bgcolor: 'rgba(129, 140, 248, 0.12)', color: 'text.primary' },
          }}
        >
          Vissza
        </Button>
        <Typography variant="h4" fontWeight={700} align="center">
          Profil
        </Typography>
      </Box>

      <Card sx={{ borderRadius: 4, overflow: 'hidden' }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack alignItems="center" spacing={1.5} sx={{ pb: 3 }}>
            <Avatar
              sx={{
                width: 72,
                height: 72,
                fontSize: 28,
                fontWeight: 700,
                background: 'linear-gradient(135deg, #818cf8 0%, #6366f1 55%, #2dd4bf 135%)',
                color: '#ffffff',
                boxShadow: '0 10px 26px rgba(99, 102, 241, 0.28)',
              }}
            >
              {fullName || userEmail ? avatarLetter : <PersonRoundedIcon />}
            </Avatar>

            <Typography variant="h6" fontWeight={700} align="center">
              {fullName || 'Háztartási tag'}
            </Typography>
          </Stack>

          <Divider />

          <Stack divider={<Divider flexItem sx={{ borderColor: 'rgba(148, 163, 184, 0.1)' }} />} sx={{ my: 1.5 }}>
            <ProfileRow label="Email cím" value={userEmail || '—'} />
            {claims?.house_number && <ProfileRow label="Házszám" value={claims.house_number} />}
            {userId !== null && <ProfileRow label="Azonosító" value={String(userId)} />}
            <ProfileRow label="Munkamenet lejárata" value={formatExpiry(claims?.exp)} />
          </Stack>
        </CardContent>

        <Divider />

        <Box
          sx={{
            px: { xs: 3, sm: 4 },
            py: 2.5,
            bgcolor: 'rgba(10, 15, 34, 0.45)',
          }}
        >
          <Button
            variant="outlined"
            color="inherit"
            fullWidth
            startIcon={<LogoutRoundedIcon fontSize="small" />}
            onClick={handleLogout}
            sx={{
              borderRadius: 3,
              py: 1.2,
              color: '#fda4af',
              borderColor: 'rgba(251, 113, 133, 0.28)',
              '&:hover': {
                borderColor: 'rgba(251, 113, 133, 0.6)',
                bgcolor: 'rgba(251, 113, 133, 0.1)',
              },
            }}
          >
            Kijelentkezés
          </Button>
        </Box>
      </Card>
    </Container>
  )
}