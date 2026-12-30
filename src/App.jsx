import { useCallback, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Alert, Box, Snackbar } from '@mui/material'
import { AuthProvider, useAuth } from './auth/AuthContext'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AuthPage from './pages/AuthPage'
import VerifyPage from './pages/VerifyPage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/" replace />
}

function PublicAuthRoute({ notify }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <Navigate to="/modules" replace /> : <AuthPage notify={notify} />
}

export default function App() {
  const [toast, setToast] = useState({ open: false, type: 'success', message: '' })

  const notify = useCallback((type, message) => {
    setToast({ open: true, type, message })
  }, [])

  const handleCloseToast = (_, reason) => {
    if (reason === 'clickaway') return
    setToast((prev) => ({ ...prev, open: false }))
  }

  return (
    <AuthProvider>
      <BrowserRouter>
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<PublicAuthRoute notify={notify} />} />
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route
                path="/modules"
                element={
                  <ProtectedRoute>
                    <HomePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/trash"
                element={
                  <ProtectedRoute>
                    <DashboardPage notify={notify} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage notify={notify} />
                  </ProtectedRoute>
                }
              />
              <Route path="/verify" element={<VerifyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Snackbar
            open={toast.open}
            autoHideDuration={4500}
            onClose={handleCloseToast}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          >
            <Alert
              onClose={handleCloseToast}
              severity={toast.type === 'error' ? 'error' : 'success'}
              variant="filled"
              sx={{ width: '100%' }}
            >
              {toast.message}
            </Alert>
          </Snackbar>
        </Box>
      </BrowserRouter>
    </AuthProvider>
  )
}