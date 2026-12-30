import { useEffect, useRef, useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from '@mui/material'
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded'
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export default function VerifyPage() {
  const [params] = useSearchParams()
  const token = params.get('token')

  const [state, setState] = useState(token ? 'loading' : 'error')
  const [message, setMessage] = useState(
    token ? '' : 'Hiányzik a megerősítő token a linkből.',
  )

  const startedTokenRef = useRef(null)

  useEffect(() => {
    if (!token) return
    if (startedTokenRef.current === token) return
    startedTokenRef.current = token

    const storageKey = `verify_inflight_${token}`
    if (sessionStorage.getItem(storageKey) === '1') return
    sessionStorage.setItem(storageKey, '1')

    fetch(`${API_BASE}/users/verify?token=${encodeURIComponent(token)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    })
      .then(async (res) => {
        const rawText = await res.text()
        let data = {}
        try {
          data = rawText ? JSON.parse(rawText) : {}
        } catch {
          data = {}
        }

        if (res.ok) {
          setState('success')
          setMessage(data.message || 'A fiókod sikeresen megerősítve.')
        } else {
          setState('error')
          setMessage(
            data.error ||
              data.message ||
              (res.status === 404
                ? 'A megerősítő végpont nem található (404).'
                : 'A megerősítő link érvénytelen vagy lejárt.'),
          )
        }
      })
      .catch(() => {
        setState('error')
        setMessage('Nem sikerült elérni a szervert.')
      })
      .finally(() => {
        sessionStorage.removeItem(storageKey)
      })
  }, [token])

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, sm: 10 } }}>
      <Card sx={{ borderRadius: 4, textAlign: 'center' }}>
        <CardContent sx={{ p: { xs: 3.5, sm: 5 } }}>
          <Stack
            direction="column"
            alignItems="center"
            justifyContent="center"
            spacing={2.5}
            sx={{ width: '100%' }}
          >
            {state === 'loading' ? (
              <CircularProgress color="secondary" />
            ) : (
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  flexShrink: 0,
                  mx: 'auto',
                  borderRadius: 3.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor:
                    state === 'success'
                      ? 'rgba(45, 212, 191, 0.16)'
                      : 'rgba(248, 113, 113, 0.16)',
                  color: state === 'success' ? 'secondary.main' : '#f87171',
                }}
              >
                {state === 'success' ? (
                  <CheckCircleOutlineRoundedIcon fontSize="large" />
                ) : (
                  <ErrorOutlineRoundedIcon fontSize="large" />
                )}
              </Box>
            )}

            <Typography variant="h5" fontWeight={700} textAlign="center">
              {state === 'loading'
                ? 'Fiók megerősítése...'
                : state === 'success'
                  ? 'Email megerősítve'
                  : 'Sikertelen megerősítés'}
            </Typography>

            {message && (
              <Typography
                variant="body2"
                color="text.secondary"
                maxWidth={380}
                textAlign="center"
                sx={{ mx: 'auto' }}
              >
                {message}
              </Typography>
            )}

            {state !== 'loading' && (
              <Button
                component={RouterLink}
                to="/"
                variant="contained"
                color="primary"
                size="large"
                sx={{ mt: 1, minWidth: 220, mx: 'auto' }}
              >
                Tovább a bejelentkezéshez
              </Button>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Container>
  )
}