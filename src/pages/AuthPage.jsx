import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Link,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { api } from '../api/client'
import { useAuth } from '../auth/AuthContext'

function FormField({ label, helperText, ...inputProps }) {
  return (
    <Box>
      <Typography
        component="label"
        variant="caption"
        sx={{
          display: 'block',
          mb: 0.75,
          ml: 0.5,
          fontWeight: 600,
          color: 'text.secondary',
          letterSpacing: '0.02em',
        }}
      >
        {label}
      </Typography>
      <TextField fullWidth helperText={helperText} {...inputProps} />
    </Box>
  )
}

export default function AuthPage({ notify }) {
  const [mode, setMode] = useState('login')
  const [loading, setLoading] = useState(false)
  const [registeredEmail, setRegisteredEmail] = useState('')
  const navigate = useNavigate()
  const { loginWithToken } = useAuth()

  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [regForm, setRegForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    house_number: '',
  })

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const data = await api.login(loginForm)
      if (!data?.token) throw new Error('Hiányzó token a válaszban.')
      loginWithToken(data.token)
      notify('success', 'Sikeres bejelentkezés!')
      navigate('/modules')
    } catch (err) {
      notify('error', err.message || 'Sikertelen bejelentkezés.')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.register(regForm)
      setRegisteredEmail(regForm.email)
      notify('success', 'Sikeres regisztráció! Ellenőrizd az email fiókodat.')
      setRegForm({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        house_number: '',
      })
    } catch (err) {
      notify('error', err.message || 'Sikertelen regisztráció.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, sm: 7 } }}>
      <Card sx={{ borderRadius: 5 }}>
        <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
          <Tabs
            value={mode}
            onChange={(_, value) => {
              setMode(value)
              setRegisteredEmail('')
            }}
            variant="fullWidth"
            sx={{
              mb: 4,
              p: 0.6,
              borderRadius: 3.5,
              bgcolor: 'rgba(11, 16, 32, 0.7)',
              border: '1px solid rgba(148, 163, 184, 0.14)',
              minHeight: 46,
              '& .MuiTabs-indicator': { display: 'none' },
              '& .MuiTab-root': {
                minHeight: 38,
                borderRadius: 2.8,
                color: 'text.secondary',
                fontWeight: 600,
                '&.Mui-selected': {
                  background: 'linear-gradient(135deg, rgba(129,140,248,0.28), rgba(45,212,191,0.18))',
                  color: '#ffffff',
                },
              },
            }}
          >
            <Tab label="Bejelentkezés" value="login" />
            <Tab label="Regisztráció" value="register" />
          </Tabs>

          {registeredEmail && mode === 'register' && (
            <Alert severity="success" sx={{ mb: 3.5, borderRadius: 3 }}>
              A(z) <strong>{registeredEmail}</strong> címre küldtünk egy aktiváló linket (24 óráig érvényes).{' '}
              <Link component={RouterLink} to="/verify" color="inherit" underline="always">
                Token megadása
              </Link>
            </Alert>
          )}

          {mode === 'login' ? (
            <Box component="form" onSubmit={handleLogin}>
              <Box sx={{ mb: 4 }}>
                <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
                  Bejelentkezés
                </Typography>
                <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                  Lépj be a háztartási fiókodba a modulok eléréséhez.
                </Typography>
              </Box>

              <Stack spacing={2.5}>
                <FormField
                  label="Email cím"
                  type="email"
                  required
                  placeholder="te@pelda.hu"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                />

                <FormField
                  label="Jelszó"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={loading}
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{ mt: 1 }}
                >
                  {loading ? 'Belépés...' : 'Bejelentkezés'}
                </Button>
              </Stack>
            </Box>
          ) : (
            <Box component="form" onSubmit={handleRegister}>
              <Box sx={{ mb: 4 }}>
                <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
                  Fiók létrehozása
                </Typography>
                <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                  Regisztráció után az emailben kapott linkkel aktiválhatod a fiókodat.
                </Typography>
              </Box>

              <Stack spacing={2.5}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormField
                      label="Vezetéknév"
                      required
                      placeholder="Kovács"
                      value={regForm.last_name}
                      onChange={(e) => setRegForm({ ...regForm, last_name: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormField
                      label="Keresztnév"
                      required
                      placeholder="Anna"
                      value={regForm.first_name}
                      onChange={(e) => setRegForm({ ...regForm, first_name: e.target.value })}
                    />
                  </Grid>
                </Grid>

                <FormField
                  label="Házszám"
                  required
                  placeholder="12/A"
                  value={regForm.house_number}
                  onChange={(e) => setRegForm({ ...regForm, house_number: e.target.value })}
                />

                <FormField
                  label="Email cím"
                  type="email"
                  required
                  placeholder="anna@pelda.hu"
                  value={regForm.email}
                  onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                />

                <FormField
                  label="Jelszó"
                  type="password"
                  required
                  helperText="Legalább 8 karakter"
                  placeholder="••••••••"
                  value={regForm.password}
                  onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                  slotProps={{ htmlInput: { minLength: 8 } }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={loading}
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{ mt: 1 }}
                >
                  {loading ? 'Regisztráció...' : 'Regisztráció'}
                </Button>
              </Stack>
            </Box>
          )}
        </CardContent>
      </Card>
    </Container>
  )
}