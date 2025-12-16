import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false, // Disable sourcemaps for production
    minify: 'terser',
    rollupOptions: {
      input: {
        main: './index.html'
      },
      output: {
        manualChunks: undefined // Disable code splitting for this simple project
      }
    },
    chunkSizeWarningLimit: 1000
  },
  server: {
    port: 3000,
    open: true,
    cors: true,
    watch: {
      ignored: ['**/node_modules/**', '**/dist/**']
    }
  },
  preview: {
    port: 4173,
    open: true
  },
  optimizeDeps: {
    exclude: ['lucide'] // Don't bundle Lucide, load it separately
  }
})