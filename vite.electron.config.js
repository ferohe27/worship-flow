import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Config especial para Electron: rutas relativas (./) en vez de absolutas (/worship/)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist-electron',
    emptyOutDir: true,
  },
});
