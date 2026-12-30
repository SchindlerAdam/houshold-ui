import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import NotificationsOffRoundedIcon from '@mui/icons-material/NotificationsOffRounded'
import { normalizeTrash } from '../../trashMeta'

export default function SubscriptionsSection({ loading, subscriptions, saving, onChange }) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const items = subscriptions.map((item, idx) => normalizeTrash(item, idx))

  const removeOne = (id) => onChange(items.filter((t) => t.id !== id).map((t) => t.id))

  const removeAll = async () => {
    setConfirmOpen(false)
    await onChange([])
  }

  if (loading) {
    return <Skeleton variant="rounded" height={64} sx={{ borderRadius: 3 }} />
  }

  return (
    <Stack spacing={2.5}>
      {items.length === 0 ? (
        <Typography variant="body2" color="text.secondary" align="center">
          Jelenleg nem vagy feliratkozva egyetlen kukára sem.
        </Typography>
      ) : (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1 }}>
          {items.map((trash) => {
            const Icon = trash.icon
            return (
              <Chip
                key={trash.id}
                icon={<Icon style={{ color: trash.color }} />}
                label={trash.title}
                onDelete={saving ? undefined : () => removeOne(trash.id)}
                sx={{
                  bgcolor: trash.tint,
                  border: '1px solid rgba(31, 35, 64, 0.08)',
                  fontWeight: 600,
                  maxWidth: '100%',
                }}
              />
            )
          })}
        </Box>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={{ justifyContent: 'center', alignItems: 'stretch' }}>
        <Button
          component={RouterLink}
          to="/trash"
          variant="outlined"
          color="inherit"
          startIcon={<EditRoundedIcon fontSize="small" />}
          sx={{ borderColor: 'divider' }}
        >
          {items.length === 0 ? 'Feliratkozás' : 'Módosítás'}
        </Button>
        {items.length > 0 && (
          <Button
            color="inherit"
            disabled={saving}
            startIcon={<NotificationsOffRoundedIcon fontSize="small" />}
            onClick={() => setConfirmOpen(true)}
            sx={{ color: '#e11d48' }}
          >
            Leiratkozás mindenről
          </Button>
        )}
      </Stack>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Leiratkozás</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Biztosan leiratkozol az összes kukaértesítésről? Ezután nem kapsz emlékeztetőt.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" onClick={() => setConfirmOpen(false)}>
            Mégse
          </Button>
          <Button variant="contained" onClick={removeAll}>
            Leiratkozom
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
