import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site under /<repo>/; the deploy workflow sets PAGES_BASE. Locally it's /.
  base: process.env.PAGES_BASE ?? '/',
  // The PDF library is loaded on demand, only when someone exports a sheet.
  build: { chunkSizeWarningLimit: 1500 },
})
