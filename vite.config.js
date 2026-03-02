import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Railway injects PORT at runtime — vite preview must listen on it.
const PORT = parseInt(process.env.PORT || '3000', 10);

export default defineConfig({
  plugins: [react()],

  server: {
    host:       '0.0.0.0',
    port:       PORT,
    strictPort: false,
  },

  preview: {
    host:       '0.0.0.0',
    port:       PORT,
    strictPort: false,
    // Allow Railway's internal proxy hosts
    allowedHosts: ['all'],
  },

  build: {
    outDir:    'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },

  define: {
    __APP_VERSION__: JSON.stringify(
      process.env.npm_package_version ?? '3.0.0'
    ),
  },
});
