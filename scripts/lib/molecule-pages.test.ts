import { agua, etanol, makeMolecule, metano } from '../../src/test/fixtures';
import {
  escapeHtml,
  formulaHtml,
  moleculeSummary,
  relatedMolecules,
  renderIndexPage,
  renderMoleculePage,
} from './molecule-pages';

const opts = { siteUrl: 'https://exemplo.test', headAssets: '', adsClient: 'ca-pub-1' };

describe('fichas de moléculas', () => {
  it('escapa HTML e põe números da fórmula em subscrito', () => {
    expect(escapeHtml('<a & "b">')).toBe('&lt;a &amp; &quot;b&quot;&gt;');
    expect(formulaHtml('C2H6O')).toBe('C<sub>2</sub>H<sub>6</sub>O');
  });

  it('monta o texto com tipo, elementos por extenso, massa e estado', () => {
    const [first, second] = moleculeSummary(etanol);
    expect(first).toContain('Etanol é uma substância orgânica');
    expect(first).toContain('9 átomos de carbono, hidrogênio e oxigênio');
    expect(first).toContain('46,07 g/mol');
    expect(second).toContain('é líquida');
    expect(moleculeSummary(etanol)[2]).toContain('aparece em combustíveis e alimentos.');
  });

  it('relaciona moléculas que compartilham funções químicas', () => {
    const butano = makeMolecule({ id: 'butano', name: 'Butano', functionalClasses: ['alcano'] });
    expect(relatedMolecules(metano, [agua, etanol, metano, butano]).map((m) => m.id)).toEqual([
      'butano',
    ]);
  });

  it('gera a ficha com canonical, anúncios e links', () => {
    const html = renderMoleculePage(etanol, [agua, etanol], opts, '<p>Texto.</p>');
    expect(html).toContain('<link rel="canonical" href="https://exemplo.test/moleculas/etanol" />');
    expect(html).toContain('client=ca-pub-1');
    expect(html).toContain('compound/cid/702/PNG');
    expect(html).toContain('<title>Etanol (C2H6O): propriedades');
  });

  it('com texto próprio, a ficha é indexada e troca o resumo automático pelo texto', () => {
    const html = renderMoleculePage(etanol, [agua, etanol], opts, '<p>Texto escrito.</p>');
    expect(html).toContain('<p>Texto escrito.</p>');
    expect(html).not.toContain('noindex');
    expect(html).not.toContain('é uma substância orgânica');
  });

  it('sem texto próprio, a ficha fica fora do Google e sem anúncios', () => {
    const html = renderMoleculePage(etanol, [agua, etanol], opts);
    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
    expect(html).not.toContain('adsbygoogle');
  });

  it('destaca no índice as fichas completas', () => {
    const html = renderIndexPage([agua, etanol, metano], opts, ['etanol']);
    expect(html).toContain('Fichas completas');
    expect(html.indexOf('/moleculas/etanol')).toBeLessThan(html.indexOf('>A</h2>'));
  });

  it('gera o índice agrupado por letra inicial, ignorando acentos', () => {
    const html = renderIndexPage([agua, etanol, metano], opts);
    expect(html).toContain('href="/moleculas/agua"');
    expect(html.indexOf('>A</h2>')).toBeLessThan(html.indexOf('>E</h2>'));
  });
});
