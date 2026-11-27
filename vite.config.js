import { defineConfig } from 'vite';

// base: './' makes every asset path relative, so the built site works on
// GitHub Pages whether it lives at username.github.io or username.github.io/repo-name.
export default defineConfig({
  base: './',
  server: { port: 5173, open: false },
  build: { target: 'es2020' },
});
