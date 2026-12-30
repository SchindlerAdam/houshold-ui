import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
    allowedHosts: ['dms-macbook-air.tail29e36c.ts.net'],
    proxy: {
      '/users': 'http://localhost:8080',
      '/trash': 'http://localhost:8080',
    },
  },
})