import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base: the build works at any path, e.g. https://<user>.github.io/aaif-intro-talk/
  base: './',
  plugins: [react()],
})
