/// <reference types="vitest/config" />
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { Molecule } from './src/data/schema';
import { brokenLinks, loadArticles, loadGuides } from './scripts/lib/content';
import { guidesHomeList, renderGuidePage, renderGuidesIndex } from './scripts/lib/guide-pages';
import {
  renderIndexPage,
  renderMoleculePage,
  type PageOptions,
} from './scripts/lib/molecule-pages';

const DEFAULT_SITE_URL = 'https://moleculle.top';
const PAGES = ['como-jogar', 'sobre', 'privacidade'];
const INDEXED = ['', 'como-jogar', 'sobre', 'moleculas', 'guias'];

function loadMolecules(): Molecule[] {
  const file = new URL('./src/data/molecules.json', import.meta.url);
  return JSON.parse(readFileSync(file, 'utf8')) as Molecule[];
}

// Guias e textos das fichas, conferindo que todo link interno leva a uma página que existe.
function loadContent() {
  const molecules = loadMolecules();
  const guides = loadGuides(fileURLToPath(new URL('./content/guias', import.meta.url)));
  const articles = loadArticles(fileURLToPath(new URL('./content/moleculas', import.meta.url)));
  const ids = molecules.map((m) => m.id);
  const slugs = guides.map((g) => g.slug);
  const problems = [
    ...[...articles.keys()]
      .filter((id) => !ids.includes(id))
      .map((id) => `ficha sem molécula: ${id}`),
    ...guides.flatMap((g) => brokenLinks(g.html, ids, slugs).map((l) => `guia ${g.slug}: ${l}`)),
    ...[...articles].flatMap(([id, html]) =>
      brokenLinks(html, ids, slugs).map((l) => `ficha ${id}: ${l}`),
    ),
  ];
  if (problems.length) throw new Error(`Conteúdo com links quebrados:\n${problems.join('\n')}`);
  return { molecules, guides, articles };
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

// Gera o HTML de /moleculas e /guias (índices e páginas) para um caminho, ou null se não for deles.
function renderContentPage(
  path: string,
  opts: PageOptions,
  content = loadContent(),
): string | null {
  const match = path.match(/^\/(moleculas|guias)(?:\/([a-z0-9-]+))?\/?$/);
  if (!match) return null;
  const { molecules, guides, articles } = content;
  const [, section, slug] = match;
  if (section === 'guias') {
    if (!slug) return renderGuidesIndex(guides, opts);
    const guide = guides.find((g) => g.slug === slug);
    return guide ? renderGuidePage(guide, guides, opts) : null;
  }
  if (!slug) return renderIndexPage(molecules, opts, [...articles.keys()]);
  const molecule = molecules.find((m) => m.id === slug);
  return molecule ? renderMoleculePage(molecule, molecules, opts, articles.get(slug)) : null;
}

// Fichas, guias, robots.txt e sitemap.xml, todos com o domínio atual.
function contentPages(siteUrl: string, adsClient: string): Plugin {
  return {
    name: 'content-pages',
    transformIndexHtml(html) {
      return html.replace('<!--guias-->', guidesHomeList(loadContent().guides));
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0] ?? '';
        const html = renderContentPage(path, {
          siteUrl,
          adsClient,
          headAssets: '<script type="module" src="/src/page.ts"></script>',
        });
        if (!html) return next();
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
      const content = loadContent();
      const { molecules, guides, articles } = content;
      const pages = [
        'moleculas',
        'guias',
        ...molecules.map((m) => `moleculas/${m.id}`),
        ...guides.map((g) => `guias/${g.slug}`),
      ];
      for (const page of pages) {
        this.emitFile({
          type: 'asset',
          fileName: `${page}.html`,
          source: renderContentPage(`/${page}`, opts, content) ?? '',
        });
      }

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
      // Só entram no sitemap as páginas com texto próprio; as outras fichas são noindex.
      const indexed = [
        ...INDEXED,
        ...guides.map((g) => `guias/${g.slug}`),
        ...[...articles.keys()].map((id) => `moleculas/${id}`),
      ];
      const urls = indexed.map((p) => `  <url><loc>${siteUrl}/${p}</loc></url>`).join('\n');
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
