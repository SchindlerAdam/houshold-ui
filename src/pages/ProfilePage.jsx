import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import PageHeader from '../components/PageHeader'
import AvatarSection from '../components/profile/AvatarSection'
import PasswordForm from '../components/profile/PasswordForm'
import SubscriptionsSection from '../components/profile/SubscriptionsSection'
import { api } from '../api/client'
import { useAuth } from '../auth/AuthContext'

function formatDate(value, withTime = false) {
  if (!value) return 'Ismeretlen'
  const date = typeof value === 'number' ? new Date(value * 1000) : new Date(value)
  if (Number.isNaN(date.getTime())) return 'Ismeretlen'
  return date.toLocaleString('hu-HU', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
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
        gap: 0.5,
        py: 1.25,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant="body2" sx={{ fontWeight: 600, overflowWrap: 'anywhere', minWidth: 0, textAlign: { xs: 'left', sm: 'right' } }}
      >
        {value}
      </Typography>
    </Box>
  )
}

function Section({ title, children }) {
  return (
    <Card sx={{ borderRadius: 5 }}>
      <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        <Typography variant="h6" align="center" sx={{ mb: 2.5 }}>
          {title}
        </Typography>
        {children}
      </CardContent>
    </Card>
  )
}

export default function ProfilePage({ notify }) {
  const { token, claims, logout } = useAuth()
  const navigate = useNavigate()

  const [profile, setProfile] = useState(null)
  const [subscriptions, setSubscriptions] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [savingSubs, setSavingSubs] = useState(false)

  const handleUnauthorized = useCallback(() => {
    logout()
    notify?.('error', 'A munkamenet lejárt, jelentkezz be újra.')
    navigate('/', { replace: true })
  }, [logout, navigate, notify])

  useEffect(() => {
    let active = true

    Promise.all([api.getMe(token), api.getMySubscriptions(token)])
      .then(([me, subs]) => {
        if (!active) return
        setProfile(me)
        setSubscriptions(Array.isArray(subs) ? subs : [])
      })
      .catch((err) => {
        if (!active) return
        if (err.status === 401) {
          handleUnauthorized()
          return
        }
        setLoadError(err.message || 'Nem sikerült betölteni a profilt.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [token, handleUnauthorized])

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1)
    else navigate('/modules', { replace: true })
  }

  const handleLogout = () => {
    logout()
    notify?.('success', 'Sikeresen kijelentkeztél.')
    navigate('/', { replace: true })
  }

  const handleSubscriptionChange = async (ids) => {
    setSavingSubs(true)
    try {
      await api.setSubscriptions(ids, token)
      setSubscriptions(await api.getMySubscriptions(token))
      notify?.('success', ids.length === 0 ? 'Leiratkoztál az értesítésekről.' : 'A feliratkozás frissítve.')
    } catch (err) {
      if (err.status === 401) {
        handleUnauthorized()
        return
      }
      notify?.('error', err.message || 'Nem sikerült menteni a feliratkozást.')
    } finally {
      setSavingSubs(false)
    }
  }

  const fullName = profile ? [profile.last_name, profile.first_name].filter(Boolean).join(' ') : ''
  const letter = (fullName || profile?.email || '').charAt(0).toUpperCase()

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
      <PageHeader title="Profil" onBack={handleBack} sx={{ mb: 4 }} />

      {loadError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {loadError}
        </Alert>
      )}

      <Stack spacing={{ xs: 2.5, sm: 3 }} sx={{ maxWidth: 720, mx: 'auto' }}>
        <Card sx={{ borderRadius: 5 }}>
          <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
            {loading ? (
              <Stack spacing={2} sx={{ alignItems: 'center' }}>
                <Skeleton variant="circular" width={120} height={120} />
                <Skeleton width="40%" />
                <Skeleton variant="rounded" width="100%" height={120} />
              </Stack>
            ) : (
              <>
                <AvatarSection
                  token={token}
                  hasAvatar={Boolean(profile?.has_avatar)}
                  letter={letter}
                  notify={notify}
                  onUnauthorized={handleUnauthorized}
                />

                <Typography variant="h5" align="center" sx={{ mt: 2.5, mb: 2.5, overflowWrap: 'anywhere' }}>
                  {fullName || 'Háztartási tag'}
                </Typography>

                <Divider />
                <Stack divider={<Divider flexItem />}>
                  <ProfileRow label="Email cím" value={profile?.email || '—'} />
                  {profile?.house_number && <ProfileRow label="Házszám" value={profile.house_number} />}
                  <ProfileRow label="Regisztráció" value={formatDate(profile?.created_at)} />
                  <ProfileRow label="Munkamenet lejárata" value={formatDate(claims?.exp, true)} />
                </Stack>
              </>
            )}
          </CardContent>
        </Card>

        <Section title="Kukafeliratkozások">
          <SubscriptionsSection
            loading={loading}
            subscriptions={subscriptions}
            saving={savingSubs}
            onChange={handleSubscriptionChange}
          />
        </Section>

        <Section title="Jelszó módosítása">
          <PasswordForm token={token} notify={notify} onUnauthorized={handleUnauthorized} />
        </Section>

        <Button
          variant="outlined"
          color="inherit"
          fullWidth
          startIcon={<LogoutRoundedIcon fontSize="small" />}
          onClick={handleLogout}
          sx={{
            py: 1.2,
            color: '#e11d48',
            borderColor: 'rgba(225, 29, 72, 0.3)',
            '&:hover': {
              borderColor: 'rgba(225, 29, 72, 0.6)',
              bgcolor: 'rgba(225, 29, 72, 0.08)',
            },
          }}
        >
          Kijelentkezés
        </Button>
      </Stack>
    </Container>
  )
}
