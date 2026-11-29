/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const DEFAULT_SITE_URL = 'https://moleculle.vercel.app';
const PAGES = ['como-jogar', 'sobre', 'privacidade'];
const INDEXED = ['', 'como-jogar', 'sobre'];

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

// Gera robots.txt e sitemap.xml com o domínio atual, para trocar de domínio num lugar só.
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'seo-files',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
      const urls = INDEXED.map((p) => `  <url><loc>${siteUrl}/${p}</loc></url>`).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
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

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '');
  // O Vite lê as variáveis VITE_ do process.env, então isso vale para o HTML e o código.
  process.env.VITE_SITE_URL = siteUrl;

  return {
    plugins: [react(), tailwindcss(), cleanUrls(), seoFiles(siteUrl)],
    build: { rollupOptions: { input } },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test/setup.ts'],
    },
  };
});
