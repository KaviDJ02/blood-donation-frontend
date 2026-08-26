import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/donor-service': env.VITE_API_BASE_URL,
        '/blood-request-service': env.VITE_API_BASE_URL,
        '/donation-service': env.VITE_API_BASE_URL,
      },
    },
  }
})
