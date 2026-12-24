import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/brain-games-CI/CD/', // เปลี่ยนเป็นชื่อ repo ของคุณ
})