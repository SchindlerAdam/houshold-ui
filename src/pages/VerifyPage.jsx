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

import { api } from '../api/client'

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

    api
      .verifyEmail(token)
      .then((data) => {
        setState('success')
        setMessage(data?.message || 'A fiókod sikeresen megerősítve.')
      })
      .catch((err) => {
        setState('error')
        if (err.status === 404) {
          setMessage('A megerősítő végpont nem található (404).')
        } else if (err.status) {
          setMessage(err.message || 'A megerősítő link érvénytelen vagy lejárt.')
        } else {
          setMessage('Nem sikerült elérni a szervert.')
        }
      })
  }, [token])

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 6, sm: 10 } }}>
      <Card sx={{ borderRadius: 4, textAlign: 'center' }}>
        <CardContent sx={{ p: { xs: 3.5, sm: 5 } }}>
          <Stack
            direction="column"
            spacing={2.5} sx={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}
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
                      ? 'rgba(13, 148, 136, 0.12)'
                      : 'rgba(225, 29, 72, 0.1)',
                  color: state === 'success' ? 'secondary.main' : '#e11d48',
                }}
              >
                {state === 'success' ? (
                  <CheckCircleOutlineRoundedIcon fontSize="large" />
                ) : (
                  <ErrorOutlineRoundedIcon fontSize="large" />
                )}
              </Box>
            )}

            <Typography variant="h5" sx={{ fontWeight: 700, textAlign: 'center' }}>
              {state === 'loading'
                ? 'Fiók megerősítése...'
                : state === 'success'
                  ? 'Email megerősítve'
                  : 'Sikertelen megerősítés'}
            </Typography>

            {message && (
              <Typography
                variant="body2"
                color="text.secondary" sx={{ maxWidth: 380, textAlign: 'center', mx: 'auto' }}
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
                sx={{ mt: 1, width: { xs: '100%', sm: 'auto' }, minWidth: { sm: 220 }, mx: 'auto' }}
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