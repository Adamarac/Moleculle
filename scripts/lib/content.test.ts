import { brokenLinks, parseGuide, renderMarkdown, splitFrontmatter } from './content';
import { renderGuidePage, renderGuidesIndex } from './guide-pages';

const opts = { siteUrl: 'https://exemplo.test', headAssets: '', adsClient: 'ca-pub-1' };
const guideText = `---
title: Polaridade
description: O que deixa uma molécula polar.
order: 1
---
Abertura.

## Seção

Veja a [água](/moleculas/agua).
`;

describe('conteúdo em Markdown', () => {
  it('separa o cabeçalho do texto', () => {
    const { data, body } = splitFrontmatter(guideText);
    expect(data).toEqual({
      title: 'Polaridade',
      description: 'O que deixa uma molécula polar.',
      order: 1,
    });
    expect(body.startsWith('Abertura.')).toBe(true);
  });

  it('converte Markdown em HTML', () => {
    expect(renderMarkdown('## Título\n\nTexto **forte**.')).toContain('<h2>Título</h2>');
  });

  it('recusa guia sem título', () => {
    expect(() => parseGuide('x', '---\ndescription: a\norder: 1\n---\nTexto')).toThrow(/cabeçalho/);
  });

  it('acha links internos quebrados e ignora os externos', () => {
    const html = renderMarkdown(
      '[a](/moleculas/agua) [b](/moleculas/nada) [c](/guias/polaridade) [d](https://pubchem.ncbi.nlm.nih.gov)',
    );
    expect(brokenLinks(html, ['agua'], ['acidos'])).toEqual([
      '/moleculas/nada',
      '/guias/polaridade',
    ]);
  });

  it('gera a página do guia e o índice com os outros guias', () => {
    const polaridade = parseGuide('polaridade', guideText);
    const outro = { ...polaridade, slug: 'massa-molar', title: 'Massa molar', order: 2 };
    const html = renderGuidePage(polaridade, [polaridade, outro], opts);
    expect(html).toContain('<link rel="canonical" href="https://exemplo.test/guias/polaridade" />');
    expect(html).toContain('<h2>Seção</h2>');
    expect(html).toContain('href="/guias/massa-molar"');
    expect(html).toContain('client=ca-pub-1');
    expect(renderGuidesIndex([polaridade, outro], opts)).toContain('href="/guias/polaridade"');
  });
});
