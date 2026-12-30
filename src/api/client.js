const API_BASE = import.meta.env.VITE_API_BASE_URL || ''

function buildError(res, data) {
  const message =
    (typeof data === 'string' && data) ||
    (data && (data.message || data.error)) ||
    `Hiba (${res.status})`
  const err = new Error(message)
  err.status = res.status
  return err
}

async function send(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  let payload

  if (body instanceof FormData) {
    // The browser sets the multipart boundary itself.
    payload = body
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }
  if (token) {
    headers['Authorization'] = token
  }

  return fetch(`${API_BASE}${path}`, { method, headers, body: payload })
}

async function parseBody(res) {
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return { message: text }
  }
}

async function request(path, options) {
  const res = await send(path, options)
  const data = await parseBody(res)
  if (!res.ok) throw buildError(res, data)
  return data
}

export const api = {
  register: (payload) => request('/users/register', { method: 'POST', body: payload }),
  login: (payload) => request('/users/login', { method: 'POST', body: payload }),
  verifyEmail: (token) => request(`/users/verify?token=${encodeURIComponent(token)}`),
  getAllTrash: () => request('/trash/get-all'),

  getMe: (token) => request('/users/me', { token }),
  changePassword: (payload, token) =>
    request('/users/me/password', { method: 'PUT', body: payload, token }),

  uploadAvatar: (file, token) => {
    const form = new FormData()
    form.append('avatar', file)
    return request('/users/me/avatar', { method: 'PUT', body: form, token })
  },
  deleteAvatar: (token) => request('/users/me/avatar', { method: 'DELETE', token }),
  // Resolves to an image Blob, or null when the user has no avatar.
  getAvatar: async (token) => {
    const res = await send('/users/me/avatar', { token })
    if (res.status === 404) return null
    if (!res.ok) throw buildError(res, await parseBody(res))
    return res.blob()
  },

  getMySubscriptions: (token) => request('/trash/subscriptions', { token }),
  // Replaces the whole set. An empty list unsubscribes from everything.
  setSubscriptions: (ids, token) =>
    request('/trash/subscriptions', { method: 'PUT', body: { ids }, token }),
}
