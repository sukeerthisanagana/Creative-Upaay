// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // 👇 This is crucial for GitHub Pages:
  base: '/tast-manager/',
  plugins: [tailwindcss(), react()],
})
