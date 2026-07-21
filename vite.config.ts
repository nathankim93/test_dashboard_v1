import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 5200,
    strictPort: true,
    watch: {
      ignored: ['**/_xlsx_unzip/**', '**/node_modules/**'],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 5200,
    strictPort: true,
  },
})
