import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // The repository's GitHub Pages project site is served from /product-space/.
  base: '/product-space/',
  plugins: [react()],
})
