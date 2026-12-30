const API_BASE = import.meta.env.VITE_API_BASE_URL || ''

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {}

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  if (token) {
    headers['Authorization'] = token
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const contentType = res.headers.get('content-type') || ''
  let data = null
  if (contentType.includes('application/json')) {
    data = await res.json()
  } else {
    const text = await res.text()
    data = text ? { message: text } : null
  }

  if (!res.ok) {
    const message =
      (data && (data.message || data.error)) ||
      (typeof data === 'string' ? data : `Hiba (${res.status})`)
    const err = new Error(message)
    err.status = res.status
    throw err
  }

  return data
}

export const api = {
  register: (payload) => request('/users/register', { method: 'POST', body: payload }),
  login: (payload) => request('/users/login', { method: 'POST', body: payload }),
  verifyEmail: (token) => request(`/users/verify?token=${encodeURIComponent(token)}`),
  getAllTrash: () => request('/trash/get-all'),
  subscribeTrash: (ids, token) =>
    request('/trash/subscribe', { method: 'POST', body: { ids }, token }),
}