import { useEffect, useRef, useState } from 'react'
import { Avatar, Button, Stack } from '@mui/material'
import UploadRoundedIcon from '@mui/icons-material/UploadRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import { api } from '../../api/client'
import { ACCENT_GRADIENT } from '../../theme'

const MAX_BYTES = 2 * 1024 * 1024
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp']

export default function AvatarSection({ token, hasAvatar, letter, notify, onUnauthorized }) {
  const [url, setUrl] = useState(null)
  const [busy, setBusy] = useState(false)
  const urlRef = useRef(null)
  const inputRef = useRef(null)

  const applyBlob = (blob) => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = blob ? URL.createObjectURL(blob) : null
    setUrl(urlRef.current)
  }

  useEffect(() => {
    if (!hasAvatar) return undefined
    let active = true
    api
      .getAvatar(token)
      .then((blob) => {
        if (active && blob) applyBlob(blob)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [token, hasAvatar])

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    },
    [],
  )

  const handleError = (err, fallback) => {
    if (err.status === 401) {
      onUnauthorized()
      return
    }
    notify('error', err.message || fallback)
  }

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    if (!ACCEPTED.includes(file.type)) {
      notify('error', 'Csak JPEG, PNG vagy WebP kép tölthető fel.')
      return
    }
    if (file.size > MAX_BYTES) {
      notify('error', 'A kép legfeljebb 2 MB lehet.')
      return
    }

    setBusy(true)
    try {
      await api.uploadAvatar(file, token)
      applyBlob(file)
      notify('success', 'A profilkép frissítve.')
    } catch (err) {
      handleError(err, 'Nem sikerült feltölteni a képet.')
    } finally {
      setBusy(false)
    }
  }

  const handleDelete = async () => {
    setBusy(true)
    try {
      await api.deleteAvatar(token)
      applyBlob(null)
      notify('success', 'A profilkép törölve.')
    } catch (err) {
      handleError(err, 'Nem sikerült törölni a képet.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Stack spacing={2} sx={{ alignItems: 'center', justifyContent: 'center', width: '100%' }}>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(',')}
        onChange={handleFile}
        hidden
      />

      <Avatar
        src={url || undefined}
        alt="Profilkép"
        sx={{
          width: { xs: 104, sm: 120 },
          height: { xs: 104, sm: 120 },
          fontSize: 44,
          fontWeight: 700,
          background: ACCENT_GRADIENT,
          color: '#fff',
          boxShadow: '0 12px 30px -8px rgba(99, 102, 241, 0.55)',
        }}
      >
        {letter || <PersonRoundedIcon fontSize="inherit" />}
      </Avatar>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ alignItems: 'center', justifyContent: 'center', width: { xs: '100%', sm: 'auto' } }}>
        <Button
          size="small"
          variant="outlined"
          color="inherit"
          startIcon={<UploadRoundedIcon fontSize="small" />}
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          sx={{ borderColor: 'divider', width: { xs: '100%', sm: 'auto' } }}
        >
          {url ? 'Kép cseréje' : 'Kép feltöltése'}
        </Button>
        {url && (
          <Button
            size="small"
            color="inherit"
            startIcon={<DeleteOutlineRoundedIcon fontSize="small" />}
            onClick={handleDelete}
            disabled={busy}
            sx={{ color: '#e11d48', width: { xs: '100%', sm: 'auto' } }}
          >
            Törlés
          </Button>
        )}
      </Stack>
    </Stack>
  )
}
