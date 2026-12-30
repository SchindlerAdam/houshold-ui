import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Container,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'
import NotificationsActiveRoundedIcon from '@mui/icons-material/NotificationsActiveRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded'
import SaveRoundedIcon from '@mui/icons-material/SaveRounded'
import PageHeader from '../components/PageHeader'
import { normalizeTrash } from '../trashMeta'
import { api } from '../api/client'
import { useAuth } from '../auth/AuthContext'

export default function DashboardPage({ notify }) {
  const { token, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [rawTrashes, setRawTrashes] = useState([])
  const [initialIds, setInitialIds] = useState([])
  const [selectedIds, setSelectedIds] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true

    Promise.all([
      api.getAllTrash(),
      // A failed subscription lookup should not hide the list of trash types.
      api.getMySubscriptions(token).catch(() => []),
    ])
      .then(([all, mine]) => {
        if (!active) return
        setRawTrashes(Array.isArray(all) ? all : [])
        const ids = (Array.isArray(mine) ? mine : []).map((item) => item.ID ?? item.id)
        setInitialIds(ids)
        setSelectedIds(ids)
      })
      .catch((err) => {
        if (!active) return
        const msg = err.message || 'Nem sikerült betölteni a kukatípusokat.'
        setLoadError(msg)
        notify('error', msg)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [notify, token])

  const trashes = useMemo(
    () => rawTrashes.map((item, idx) => normalizeTrash(item, idx)),
    [rawTrashes],
  )

  const toggleId = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1)
    else navigate('/modules', { replace: true })
  }

  const dirty =
    selectedIds.length !== initialIds.length ||
    selectedIds.some((id) => !initialIds.includes(id))

  const handleSave = async () => {
    if (!isAuthenticated) {
      notify('error', 'A feliratkozáshoz előbb jelentkezz be.')
      return
    }

    setSaving(true)
    try {
      await api.setSubscriptions(selectedIds, token)
      setInitialIds(selectedIds)
      notify(
        'success',
        selectedIds.length === 0
          ? 'Leiratkoztál az értesítésekről.'
          : 'Feliratkozás elmentve! 17:00-kor kapsz értesítőt.',
      )
    } catch (err) {
      notify('error', err.message || 'Nem sikerült menteni a feliratkozást.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
      <PageHeader title="Kukafeliratkozás" onBack={handleBack} sx={{ mb: 1.5 }} />

      <Stack spacing={1.5} sx={{ alignItems: 'center', mb: 5 }}>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ maxWidth: 480 }}>
          Jelöld be, melyik kukák elszállításáról szeretnél előző délután emailt kapni.
        </Typography>
        <Chip
          icon={<NotificationsActiveRoundedIcon />}
          label="Napi 17:00"
          color="secondary"
          variant="outlined"
          size="small"
          sx={{
            width: 'fit-content',
            alignSelf: 'center',
            px: 0.75,
            bgcolor: 'rgba(13, 148, 136, 0.08)',
          }}
        />
      </Stack>

      {loadError && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {loadError}
        </Alert>
      )}

      <Grid container spacing={2.5}>
        {loading ? (
          [0, 1, 2].map((i) => (
            <Grid size={{ xs: 12, sm: 4 }} key={i}>
              <Skeleton variant="rounded" height={230} sx={{ borderRadius: 4 }} />
            </Grid>
          ))
        ) : trashes.length === 0 ? (
          <Grid size={{ xs: 12 }}>
            <Alert severity="info" sx={{ borderRadius: 3 }}>
              Jelenleg nincs elérhető kukatípus a szerverről.
            </Alert>
          </Grid>
        ) : (
          trashes.map((trash) => {
            const Icon = trash.icon
            const checked = selectedIds.includes(trash.id)

            return (
              <Grid size={{ xs: 12, sm: 4 }} key={trash.id}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: 5,
                    borderColor: checked ? 'secondary.main' : 'divider',
                    backgroundImage: checked
                      ? 'linear-gradient(160deg, rgba(13, 148, 136, 0.1) 0%, rgba(255, 255, 255, 0.9) 70%)'
                      : undefined,
                    boxShadow: checked
                      ? '0 0 0 1px rgba(13, 148, 136, 0.55), 0 16px 34px rgba(49, 46, 129, 0.18)'
                      : undefined,
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      borderColor: checked ? 'secondary.main' : 'rgba(99, 102, 241, 0.4)',
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => toggleId(trash.id)}
                    aria-pressed={checked}
                    sx={{ height: '100%', display: 'flex', alignItems: 'stretch' }}
                  >
                    <CardContent
                      sx={{
                        width: '100%',
                        py: 3.5,
                        px: 2.5,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        textAlign: 'center',
                        gap: 2.25,
                      }}
                    >
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 3.5,
                          bgcolor: trash.tint,
                          color: trash.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid rgba(31, 35, 64, 0.06)',
                        }}
                      >
                        <Icon fontSize="medium" />
                      </Box>

                      <Box>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                          {trash.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {trash.desc}
                        </Typography>
                      </Box>

                      {checked ? (
                        <CheckCircleRoundedIcon color="secondary" aria-hidden />
                      ) : (
                        <RadioButtonUncheckedRoundedIcon sx={{ color: 'text.secondary' }} aria-hidden />
                      )}
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            )
          })
        )}
      </Grid>

      <Card sx={{ mt: 3.5, borderRadius: 4 }}>
        <CardContent sx={{ px: { xs: 2.5, sm: 4 }, py: 3 }}>
          <Stack spacing={2} sx={{ alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary" align="center">
              Kiválasztva: <strong style={{ color: '#1f2340' }}>{selectedIds.length}</strong> kukatípus
            </Typography>

            <Button
              variant="contained"
              color="primary"
              size="large"
              disabled={saving || !isAuthenticated || !dirty}
              startIcon={<SaveRoundedIcon />}
              onClick={handleSave}
              sx={{
                minWidth: { xs: '100%', sm: 240 },
                whiteSpace: 'nowrap',
                '&.Mui-disabled': {
                  background: 'rgba(99, 102, 241, 0.12)',
                  color: 'rgba(31, 35, 64, 0.38)',
                },
              }}
            >
              {saving
                ? 'Mentés...'
                : selectedIds.length === 0 && initialIds.length > 0
                  ? 'Leiratkozás mentése'
                  : 'Feliratkozás mentése'}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  )
}