import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // O chunk do Three.js (~240 KB gzip) é carregado sob demanda
  build: { chunkSizeWarningLimit: 1000 },
})
