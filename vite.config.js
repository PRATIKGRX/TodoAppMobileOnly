import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate', // automatically update SW
      includeAssets: ['192icon.png', '512png.png'],
      manifest: {
        name: 'My Todo App',
        short_name: 'TodoApp',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#fffffff',
        icons: [
          {
            src: '/192icon.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/512png.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      },
      workbox: {
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/.*\.(js|css|png|jpg|svg|ico)/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'assets',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 Days
              }
            }
          }
        ]
      }
    })
  ]
});
