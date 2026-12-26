import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' ensures assets load properly on any GitHub Pages subpath
// (e.g. https://<username>.github.io/<repo-name>/)
export default defineConfig({
  base: './',
  plugins: [react()],
});
