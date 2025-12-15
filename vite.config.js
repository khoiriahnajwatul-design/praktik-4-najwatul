import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/praktik-4-najwatul/', // <-- SESUAIKAN DENGAN NAMA REPO
});
