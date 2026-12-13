import type { Guide } from './content';
import { escapeHtml, layout, type PageOptions } from './molecule-pages';

function guideList(guides: Guide[]): string {
  return guides
    .map(
      (g) => `        <li class="rounded-lg bg-slate-800 px-4 py-3">
          <a href="/guias/${g.slug}" class="font-semibold text-white hover:underline">${escapeHtml(g.title)}</a>
          <p class="mt-1 text-sm text-slate-400">${escapeHtml(g.description)}</p>
        </li>`,
    )
    .join('\n');
}

export function renderGuidePage(guide: Guide, all: Guide[], opts: PageOptions): string {
  const others = all.filter((g) => g.slug !== guide.slug);
  const body = `      <p class="mb-2 text-sm text-slate-400"><a href="/guias" class="hover:text-white">Guias</a></p>
      <h1 class="mb-6 text-4xl font-bold tracking-tight text-white">${escapeHtml(guide.title)}</h1>
      <div class="article">
${guide.html}
      </div>
      <h2 class="mt-10 mb-3 text-2xl font-semibold text-white">Outros guias</h2>
      <ul class="mb-4 space-y-2">
${guideList(others)}
      </ul>
      <p class="mt-10"><a href="/" class="text-sky-400 underline">Jogar Moleculle</a></p>`;

  return layout(opts, {
    title: `${guide.title} | Moleculle`,
    description: guide.description,
    path: `/guias/${guide.slug}`,
    body,
  });
}

export function renderGuidesIndex(guides: Guide[], opts: PageOptions): string {
  const body = `      <h1 class="mb-6 text-4xl font-bold tracking-tight text-white">Guias de química</h1>
      <p class="mb-6">
        Cada coluna do Moleculle compara uma propriedade química. Estes guias explicam o que está
        por trás de cada uma, com exemplos das moléculas do jogo, para você chutar melhor e, de
        quebra, revisar a matéria.
      </p>
      <ul class="mb-4 space-y-2">
${guideList(guides)}
      </ul>`;

  return layout(opts, {
    title: 'Guias de química: polaridade, ácidos e bases, funções e mais | Moleculle',
    description:
      'Guias de química para estudantes: polaridade, caráter ácido-base, estado físico, funções químicas, massa molar e fórmulas, com exemplos.',
    path: '/guias',
    body,
  });
}

// Lista curta de guias para a página inicial.
export function guidesHomeList(guides: Guide[]): string {
  return guides
    .map(
      (g) =>
        `<li><a href="/guias/${g.slug}" class="text-sky-400 hover:underline">${escapeHtml(g.title)}</a></li>`,
    )
    .join('');
}
