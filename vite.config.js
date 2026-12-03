import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Root hosting (Vercel/Netlify) vs. GitHub Pages project path (/ummuuu/).
const rootHost = process.env.VERCEL === '1' || process.env.NETLIFY === 'true'

export default defineConfig({
  base: rootHost ? '/' : '/ummuuu/',
  plugins: [react()],
})
