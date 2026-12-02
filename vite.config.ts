import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

// En mode "pages" (GitHub Pages), le site est servi depuis /pathcraft/ au lieu de la racine
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/pathcraft/' : '/',
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
}))
