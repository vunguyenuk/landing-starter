import { defineConfig } from 'vite'

export default defineConfig({
  // Static landing page: build output goes to /dist
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
  server: {
    open: true, // tự mở trình duyệt khi chạy npm run dev
  },
})
