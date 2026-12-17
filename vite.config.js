import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const site = loadEnv(mode, process.cwd()).VITE_SITE_URL;
  return {
    base: site ? new URL(site).pathname.replace(/\/+$/, '') + '/' : '/',
    plugins: [react()],
    build: { copyPublicDir: false },
    server: { port: 3000, open: false }
  }
})
