import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path/win32';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001 //default dev port
  },
  resolve: {
    alias: {
      // Optional: add path aliases here
      '@components': '/src/components',
      '@services': '/src/services',
      '@': '/src',
    }
  }
});