import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Checkbox,
  Chip,
  Container,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import RecyclingRoundedIcon from '@mui/icons-material/RecyclingRounded'
import ParkRoundedIcon from '@mui/icons-material/ParkRounded'
import NotificationsActiveRoundedIcon from '@mui/icons-material/NotificationsActiveRounded'
import SaveRoundedIcon from '@mui/icons-material/SaveRounded'
import { api } from '../api/client'
import { useAuth } from '../auth/AuthContext'

const TYPE_META = {
  leftover: {
    title: 'Vegyes',
    desc: 'Általános háztartási hulladék',
    icon: DeleteOutlineRoundedIcon,
    color: '#a5b4fc',
    tint: 'rgba(129, 140, 248, 0.16)',
  },
  recycle: {
    title: 'Szelektív',
    desc: 'Műanyag, papír és fém',
    icon: RecyclingRoundedIcon,
    color: '#38bdf8',
    tint: 'rgba(56, 189, 248, 0.16)',
  },
  bio: {
    title: 'Zöld',
    desc: 'Kerti és lebomló hulladék',
    icon: ParkRoundedIcon,
    color: '#2dd4bf',
    tint: 'rgba(45, 212, 191, 0.16)',
  },
}

function normalizeTrash(item, index) {
  const id = item?.ID ?? item?.id ?? index + 1
  const rawType = String(item?.Type ?? item?.type ?? '').trim().toLowerCase()
  const meta = TYPE_META[rawType] || {
    title: item?.LabelHU ?? item?.label_hu ?? `Kuka #${id}`,
    desc: 'Háztartási hulladéktípus',
    icon: DeleteOutlineRoundedIcon,
    color: '#a5b4fc',
    tint: 'rgba(129, 140, 248, 0.16)',
  }

  return {
    id,
    type: rawType,
    title: item?.LabelHU ?? item?.label_hu ?? meta.title,
    desc: meta.desc,
    icon: meta.icon,
    color: meta.color,
    tint: meta.tint,
  }
}

export default function DashboardPage({ notify }) {
  const { token, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [rawTrashes, setRawTrashes] = useState([])
  const [selectedIds, setSelectedIds] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError('')

    api
      .getAllTrash()
      .then((data) => {
        if (!active) return
        setRawTrashes(Array.isArray(data) ? data : [])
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
  }, [notify])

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

  const handleSave = async () => {
    if (!isAuthenticated) {
      notify('error', 'A feliratkozáshoz előbb jelentkezz be.')
      return
    }
    if (selectedIds.length === 0) {
      notify('error', 'Válassz ki legalább egy kukatípust.')
      return
    }

    setSaving(true)
    try {
      await api.subscribeTrash(selectedIds, token)
      notify('success', 'Feliratkozás elmentve! 17:00-kor kapsz értesítőt.')
    } catch (err) {
      notify('error', err.message || 'Nem sikerült menteni a feliratkozást.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 1.5,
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
          Kukafeliratkozás
        </Typography>
      </Box>

<Stack alignItems="center" spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="body2" color="text.secondary" align="center" maxWidth={480}>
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
            bgcolor: 'rgba(45, 212, 191, 0.08)',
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
                    borderRadius: 4,
                    borderColor: checked ? 'secondary.main' : 'divider',
                    backgroundImage: checked
                      ? 'linear-gradient(160deg, rgba(45, 212, 191, 0.16) 0%, rgba(18, 27, 56, 0.92) 65%, rgba(99, 102, 241, 0.18) 100%)'
                      : undefined,
                    boxShadow: checked
                      ? '0 0 0 1px rgba(45, 212, 191, 0.55), 0 16px 34px rgba(5, 9, 24, 0.42)'
                      : undefined,
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      borderColor: checked ? 'secondary.main' : 'rgba(129, 140, 248, 0.45)',
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => toggleId(trash.id)}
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
                          border: '1px solid rgba(148, 163, 184, 0.18)',
                        }}
                      >
                        <Icon fontSize="medium" />
                      </Box>

                      <Box>
                        <Typography variant="h6" fontWeight={700} gutterBottom>
                          {trash.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {trash.desc}
                        </Typography>
                      </Box>

                      <Checkbox
                        checked={checked}
                        color="secondary"
                        tabIndex={-1}
                        disableRipple
                        sx={{ p: 0 }}
                      />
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
          <Stack alignItems="center" spacing={2}>
            <Typography variant="body2" color="text.secondary" align="center">
              Kiválasztva: <strong style={{ color: '#f1f5ff' }}>{selectedIds.length}</strong> kukatípus
            </Typography>

            <Button
              variant="contained"
              color="primary"
              size="large"
              disabled={saving || !isAuthenticated || selectedIds.length === 0}
              startIcon={<SaveRoundedIcon />}
              onClick={handleSave}
              sx={{
                minWidth: { xs: '100%', sm: 240 },
                whiteSpace: 'nowrap',
                '&.Mui-disabled': {
                  background: 'rgba(129, 140, 248, 0.16)',
                  color: 'rgba(241, 245, 255, 0.42)',
                },
              }}
            >
              {saving ? 'Mentés...' : 'Feliratkozás mentése'}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  )
}