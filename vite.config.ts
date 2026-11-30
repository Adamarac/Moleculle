/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { Molecule } from './src/data/schema';
import { renderIndexPage, renderMoleculePage } from './scripts/lib/molecule-pages';

const DEFAULT_SITE_URL = 'https://moleculle.top';
const PAGES = ['como-jogar', 'sobre', 'privacidade'];
const INDEXED = ['', 'como-jogar', 'sobre', 'moleculas'];

function loadMolecules(): Molecule[] {
  const file = new URL('./src/data/molecules.json', import.meta.url);
  return JSON.parse(readFileSync(file, 'utf8')) as Molecule[];
}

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

// Fichas das moléculas, índice, robots.txt e sitemap.xml, todos com o domínio atual.
function contentPages(siteUrl: string, adsClient: string): Plugin {
  return {
    name: 'content-pages',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0] ?? '';
        const match = path.match(/^\/moleculas(?:\/([a-z0-9-]+))?\/?$/);
        if (!match) return next();
        const all = loadMolecules();
        const opts = {
          siteUrl,
          adsClient,
          headAssets: '<script type="module" src="/src/page.ts"></script>',
        };
        const molecule = match[1] ? all.find((m) => m.id === match[1]) : undefined;
        if (match[1] && !molecule) return next();
        const html = molecule
          ? renderMoleculePage(molecule, all, opts)
          : renderIndexPage(all, opts);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(await server.transformIndexHtml(path, html));
      });
    },
    generateBundle(_options, bundle) {
      const css = Object.values(bundle).find(
        (f) => f.type === 'asset' && f.fileName.endsWith('.css'),
      );
      const opts = {
        siteUrl,
        adsClient,
        headAssets: css ? `<link rel="stylesheet" href="/${css.fileName}" />` : '',
      };
      const all = loadMolecules();

      this.emitFile({
        type: 'asset',
        fileName: 'moleculas.html',
        source: renderIndexPage(all, opts),
      });
      for (const m of all) {
        this.emitFile({
          type: 'asset',
          fileName: `moleculas/${m.id}.html`,
          source: renderMoleculePage(m, all, opts),
        });
      }

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
      const paths = [...INDEXED, ...all.map((m) => `moleculas/${m.id}`)];
      const urls = paths.map((p) => `  <url><loc>${siteUrl}/${p}</loc></url>`).join('\n');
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
  const adsClient = env.VITE_ADSENSE_CLIENT ?? '';

  return {
    plugins: [react(), tailwindcss(), cleanUrls(), contentPages(siteUrl, adsClient)],
    build: { rollupOptions: { input } },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test/setup.ts'],
    },
  };
});
