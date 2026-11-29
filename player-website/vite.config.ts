import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The PDF library is loaded on demand, only when someone exports a sheet.
  build: { chunkSizeWarningLimit: 1500 },
})
