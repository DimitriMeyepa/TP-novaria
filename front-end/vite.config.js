import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],

  preview: {
    // permet de tester le build en local : /api est transmis au serveur de test
    proxy: { '/api': 'http://localhost:3001' },
  },

  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})