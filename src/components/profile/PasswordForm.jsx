import { useState } from 'react'
import { Box, Button, Stack, TextField } from '@mui/material'
import LockResetRoundedIcon from '@mui/icons-material/LockResetRounded'
import { api } from '../../api/client'

const EMPTY = { current: '', next: '', confirm: '' }

export default function PasswordForm({ token, notify, onUnauthorized }) {
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  const mismatch = form.confirm !== '' && form.next !== form.confirm
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.next !== form.confirm) return

    setSaving(true)
    try {
      await api.changePassword({ current_password: form.current, new_password: form.next }, token)
      notify('success', 'A jelszó megváltozott.')
      setForm(EMPTY)
    } catch (err) {
      // A 403 here means a wrong current password, not an expired session.
      if (err.status === 401) {
        onUnauthorized()
        return
      }
      notify('error', err.message || 'Nem sikerült megváltoztatni a jelszót.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          label="Jelenlegi jelszó"
          type="password"
          required
          fullWidth
          autoComplete="current-password"
          value={form.current}
          onChange={set('current')}
        />
        <TextField
          label="Új jelszó"
          type="password"
          required
          fullWidth
          autoComplete="new-password"
          helperText="8–72 karakter"
          value={form.next}
          onChange={set('next')}
          slotProps={{ htmlInput: { minLength: 8, maxLength: 72 } }}
        />
        <TextField
          label="Új jelszó megerősítése"
          type="password"
          required
          fullWidth
          autoComplete="new-password"
          error={mismatch}
          helperText={mismatch ? 'A két jelszó nem egyezik.' : ' '}
          value={form.confirm}
          onChange={set('confirm')}
        />
        <Button
          type="submit"
          variant="contained"
          disabled={saving || mismatch || !form.current || !form.next || !form.confirm}
          startIcon={<LockResetRoundedIcon />}
          sx={{ alignSelf: { xs: 'stretch', sm: 'center' }, minWidth: { sm: 240 } }}
        >
          {saving ? 'Mentés...' : 'Jelszó módosítása'}
        </Button>
      </Stack>
    </Box>
  )
}
