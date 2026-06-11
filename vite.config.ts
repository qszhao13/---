import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/Simulation-Endless-Life/',
  plugins: [vue(), tailwindcss()],
  server: {
    host: '0.0.0.0',
  },
})
