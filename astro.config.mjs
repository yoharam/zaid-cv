import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages project site: https://yoharam.github.io/zaid-cv/
  site: 'https://yoharam.github.io',
  base: '/zaid-cv',
  server: {
    host: '0.0.0.0',
    port: 4321,
    allowedHosts: true,
  },
  vite: {
    server: {
      host: '0.0.0.0',
      allowedHosts: true,
    },
    preview: {
      host: '0.0.0.0',
      allowedHosts: true,
    },
  },
});
