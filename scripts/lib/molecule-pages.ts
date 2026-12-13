import type { Molecule } from '../../src/data/schema';
import { label } from '../../src/i18n/pt-BR';

const ELEMENT_NAMES: Record<string, string> = {
  Ag: 'prata',
  Al: 'alumínio',
  Ar: 'argônio',
  Br: 'bromo',
  C: 'carbono',
  Ca: 'cálcio',
  Cl: 'cloro',
  Cu: 'cobre',
  F: 'flúor',
  Fe: 'ferro',
  H: 'hidrogênio',
  He: 'hélio',
  I: 'iodo',
  K: 'potássio',
  Mg: 'magnésio',
  Mn: 'manganês',
  N: 'nitrogênio',
  Na: 'sódio',
  O: 'oxigênio',
  P: 'fósforo',
  S: 'enxofre',
  Si: 'silício',
  Ti: 'titânio',
  Zn: 'zinco',
};

const USE_TEXT: Record<string, string> = {
  medicamento: 'medicamentos',
  alimento: 'alimentos',
  combustivel: 'combustíveis',
  limpeza: 'produtos de limpeza',
  industria: 'processos industriais',
  biologico: 'organismos vivos',
  agricultura: 'agricultura',
  cosmetico: 'cosméticos',
};

const STATE_TEXT = { solido: 'sólida', liquido: 'líquida', gas: 'um gás' } as const;
const POLARITY_TEXT = {
  polar: 'É uma substância polar',
  apolar: 'É uma substância apolar',
  ionico: 'É um composto iônico',
} as const;
const ACID_BASE_TEXT = {
  acido: 'em água tem caráter ácido',
  basico: 'em água tem caráter básico',
  neutro: 'em água é praticamente neutra',
  'nao-se-aplica': 'não tem caráter ácido-base relevante em água',
} as const;

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function formulaHtml(formula: string): string {
  return escapeHtml(formula).replace(/(\d+)/g, '<sub>$1</sub>');
}

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`;
}

function mass(value: number): string {
  return value.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}

// Texto corrido montado a partir das propriedades, para a ficha não ser só uma tabela.
export function moleculeSummary(m: Molecule): string[] {
  const kind = m.classification === 'organica' ? 'orgânica' : 'inorgânica';
  const elements = joinList(m.elements.map((e) => ELEMENT_NAMES[e] ?? e));
  const atoms = m.atomCount === 1 ? '1 átomo' : `${m.atomCount} átomos`;
  return [
    `${m.name} é uma substância ${kind} de fórmula ${formulaHtml(m.formula)}, com ${atoms} de ${elements} e massa molar de ${mass(m.molarMass)} g/mol.`,
    `A 25 °C e 1 atm, a substância pura é ${STATE_TEXT[m.state25C]}. ${POLARITY_TEXT[m.polarity]} e ${ACID_BASE_TEXT[m.acidBase]}.`,
    `Do ponto de vista da química, é classificada como ${joinList(m.functionalClasses.map((f) => label(f).toLowerCase()))}. No dia a dia aparece em ${joinList(m.uses.map((u) => USE_TEXT[u] ?? label(u).toLowerCase()))}.`,
  ];
}

// Moléculas que mais compartilham funções químicas com esta, para ligar as fichas entre si.
export function relatedMolecules(m: Molecule, all: Molecule[], limit = 6): Molecule[] {
  return all
    .filter((o) => o.id !== m.id)
    .map((o) => ({
      o,
      shared: o.functionalClasses.filter((f) => m.functionalClasses.includes(f)).length,
    }))
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared || a.o.name.localeCompare(b.o.name, 'pt-BR'))
    .slice(0, limit)
    .map((x) => x.o);
}

export interface PageOptions {
  siteUrl: string;
  headAssets: string;
  adsClient: string;
}

interface Page {
  title: string;
  description: string;
  path: string;
  body: string;
  // Páginas sem texto próprio ficam fora do Google e sem anúncios.
  noindex?: boolean;
}

export function layout(opts: PageOptions, page: Page): string {
  const url = `${opts.siteUrl}${page.path}`;
  const robots = page.noindex ? '<meta name="robots" content="noindex, follow" />' : '';
  const ads =
    opts.adsClient && !page.noindex
      ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${opts.adsClient}" crossorigin="anonymous"></script>`
      : '';
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#020617" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <link rel="canonical" href="${url}" />
    ${robots}
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${opts.siteUrl}/og.png" />
    ${ads}
    ${opts.headAssets}
  </head>
  <body>
    <main class="mx-auto max-w-2xl px-4 py-8 leading-relaxed text-slate-200">
      <nav class="mb-8 flex flex-wrap gap-4 text-sm text-slate-400">
        <a href="/" class="hover:text-white">← Jogar</a>
        <a href="/moleculas" class="hover:text-white">Moléculas</a>
        <a href="/guias" class="hover:text-white">Guias</a>
        <a href="/como-jogar" class="hover:text-white">Como jogar</a>
        <a href="/sobre" class="hover:text-white">Sobre</a>
      </nav>
${page.body}
    </main>
  </body>
</html>
`;
}

function row(name: string, value: string): string {
  return `          <tr class="border-b border-slate-800"><th class="py-2 pr-4 text-left font-medium text-slate-400">${name}</th><td class="py-2">${value}</td></tr>`;
}

// Com article (HTML do texto escrito à mão) a ficha é indexada; sem ele, fica noindex.
export function renderMoleculePage(
  m: Molecule,
  all: Molecule[],
  opts: PageOptions,
  article?: string,
): string {
  const related = relatedMolecules(m, all);
  const summary = article
    ? `      <div class="article">\n${article}\n      </div>`
    : moleculeSummary(m)
        .map((p) => `      <p class="mb-4">${p}</p>`)
        .join('\n');
  const synonyms = m.synonyms.length
    ? `      <p class="mb-4"><strong>Outros nomes:</strong> ${escapeHtml(m.synonyms.join(', '))}.</p>`
    : '';
  const notes = m.notes
    ? `      <p class="mb-4 rounded-lg bg-slate-800 px-4 py-3 text-sm"><strong>Observação:</strong> ${escapeHtml(m.notes)}</p>`
    : '';
  const relatedHtml = related.length
    ? `      <h2 class="mt-8 mb-3 text-2xl font-semibold text-white">Moléculas relacionadas</h2>
      <ul class="mb-4 flex flex-wrap gap-2">
${related.map((r) => `        <li><a href="/moleculas/${r.id}" class="block rounded bg-slate-800 px-3 py-1 hover:bg-slate-700">${escapeHtml(r.name)}</a></li>`).join('\n')}
      </ul>`
    : '';

  const body = `      <h1 class="mb-2 text-4xl font-bold tracking-tight text-white">${escapeHtml(m.name)}</h1>
      <p class="mb-6 text-xl text-slate-300">${formulaHtml(m.formula)}</p>
      <p class="mb-6 text-lg">${escapeHtml(m.description)}</p>
      <figure class="mb-6">
        <img src="https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${m.pubchemCid}/PNG?image_size=300x300" alt="Estrutura química de ${escapeHtml(m.name)}" width="300" height="300" loading="lazy" class="mx-auto rounded-lg bg-white p-2" />
        <figcaption class="mt-2 text-center text-xs text-slate-500">Estrutura: PubChem</figcaption>
      </figure>
${article ? '' : '      <h2 class="mt-8 mb-3 text-2xl font-semibold text-white">Características</h2>'}
${summary}
${synonyms}
${notes}
      <h2 class="mt-8 mb-3 text-2xl font-semibold text-white">Propriedades usadas no jogo</h2>
      <table class="mb-6 w-full text-sm">
        <tbody>
${[
  row('Tipo', label(m.classification)),
  row('Função', m.functionalClasses.map(label).join(', ')),
  row('Elementos', m.elements.join(', ')),
  row('Átomos', String(m.atomCount)),
  row('Massa molar', `${mass(m.molarMass)} g/mol`),
  row('Estado a 25 °C', label(m.state25C)),
  row('Polaridade', label(m.polarity)),
  row('Ácido-base', label(m.acidBase)),
  row('Usos', m.uses.map(label).join(', ')),
].join('\n')}
        </tbody>
      </table>
      <p class="mb-4 text-sm">Fonte da fórmula e da massa molar: <a href="https://pubchem.ncbi.nlm.nih.gov/compound/${m.pubchemCid}" class="text-sky-400 underline" rel="noreferrer">${escapeHtml(m.name)} no PubChem</a>.</p>
${relatedHtml}
      <p class="mt-10"><a href="/" class="text-sky-400 underline">Jogar Moleculle</a></p>`;

  return layout(opts, {
    title: `${m.name} (${m.formula}): propriedades e características | Moleculle`,
    description: `${m.name}, ${m.formula}: ${m.description} Massa molar, estado físico, polaridade e funções químicas.`,
    path: `/moleculas/${m.id}`,
    body,
    noindex: !article,
  });
}

// featured: ids das fichas com texto completo, listadas no topo.
export function renderIndexPage(
  all: Molecule[],
  opts: PageOptions,
  featured: string[] = [],
): string {
  const sorted = [...all].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  const groups = new Map<string, Molecule[]>();
  for (const m of sorted) {
    const letter = m.name.normalize('NFD').replace(/[̀-ͯ]/g, '')[0].toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), m]);
  }
  const sections = [...groups]
    .map(
      ([
        letter,
        items,
      ]) => `      <h2 class="mt-6 mb-2 text-xl font-semibold text-white">${letter}</h2>
      <ul class="grid grid-cols-1 gap-1 sm:grid-cols-2">
${items.map((m) => `        <li><a href="/moleculas/${m.id}" class="hover:text-white">${escapeHtml(m.name)}</a> <span class="text-sm text-slate-500">${formulaHtml(m.formula)}</span></li>`).join('\n')}
      </ul>`,
    )
    .join('\n');
  const highlighted = sorted.filter((m) => featured.includes(m.id));
  const featuredHtml = highlighted.length
    ? `      <h2 class="mt-8 mb-2 text-2xl font-semibold text-white">Fichas completas</h2>
      <p class="mb-3 text-slate-400">Com história, curiosidades e cuidados de cada substância.</p>
      <ul class="mb-4 flex flex-wrap gap-2">
${highlighted.map((m) => `        <li><a href="/moleculas/${m.id}" class="block rounded bg-slate-800 px-3 py-1 hover:bg-slate-700">${escapeHtml(m.name)}</a></li>`).join('\n')}
      </ul>
      <h2 class="mt-8 mb-2 text-2xl font-semibold text-white">Todas as moléculas</h2>`
    : '';

  const body = `      <h1 class="mb-6 text-4xl font-bold tracking-tight text-white">Moléculas do Moleculle</h1>
      <p class="mb-4">
        Todas as ${all.length} moléculas que podem aparecer no jogo, com fórmula, estrutura, massa
        molar, estado físico, polaridade, caráter ácido-base, funções químicas e usos. Cada ficha
        explica as propriedades que o jogo compara a cada chute.
      </p>
${featuredHtml}
${sections}`;

  return layout(opts, {
    title: 'Lista de moléculas: fórmulas e propriedades | Moleculle',
    description: `As ${all.length} moléculas do Moleculle, de água e etanol a cafeína e aspirina, com fórmula, massa molar e propriedades químicas.`,
    path: '/moleculas',
    body,
  });
}
