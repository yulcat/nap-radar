import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/nap-radar/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: '낮잠 레이더 — 쌍둥이 웨이크윈도우',
        short_name: '낮잠 레이더',
        description: '신생아 쌍둥이의 적정 수면 타이밍을 알려주는 Wake Window 타이머',
        theme_color: '#1e1b4b',
        background_color: '#0f0e1a',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' },
        ],
      },
    }),
  ],
})
