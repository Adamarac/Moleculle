/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const PAGES = ['como-jogar', 'sobre', 'privacidade'];

// No dev, /sobre abre sobre.html, igual ao cleanUrls da Vercel em produção.
function cleanUrls(): Plugin {
  return {
    name: 'clean-urls',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = req.url?.split('?')[0] ?? '';
        if (PAGES.includes(path.slice(1))) req.url = `${path}.html`;
        next();
      });
    },
  };
}

const input = Object.fromEntries(
  ['index', ...PAGES].map((name) => [
    name,
    fileURLToPath(new URL(`${name}.html`, import.meta.url)),
  ]),
);

export default defineConfig({
  plugins: [react(), tailwindcss(), cleanUrls()],
  build: { rollupOptions: { input } },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
});
