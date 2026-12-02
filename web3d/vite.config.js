import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { port: 5183, strictPort: true },
  test: { include: ['tests/**/*.test.js'], environment: 'node' },
});
