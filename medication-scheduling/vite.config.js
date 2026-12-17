import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Use the project sub-path on GitHub Pages and the domain root on other hosts.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
