import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the built app also works inside a folder of another website.
  base: './',
  plugins: [react(), tailwindcss()],
});
