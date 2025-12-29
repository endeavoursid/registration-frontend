import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,        // <— important: listen on 0.0.0.0 and ::1
    port: 5173,
    strictPort: true,  // fail if 5173 is taken
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      
    },
  },
});
