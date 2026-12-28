import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  server: {
    host: '127.0.0.1',
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.originals/**', '**/.review/**'] },
    watch: { ignored: ['**/.originals/**', '**/.review/**', '**/Christmas Wonderland.html', '**/screenshots/**'] },
  },
  build: { target: 'es2022', assetsInlineLimit: 65536, chunkSizeWarningLimit: 1000 },
})
