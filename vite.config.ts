import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the built app work on localhost AND on GitHub Pages
// (https://<user>.github.io/<repo>/) without changes.
export default defineConfig({
  plugins: [react()],
  base: './',
})
