import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' => static build works on any host / sub-path (GitHub Pages, Netlify, NAS...)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: { port: 5273, strictPort: true },
  build: { chunkSizeWarningLimit: 900 },
});
