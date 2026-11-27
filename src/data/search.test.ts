import { agua, etanol, makeMolecule, metano } from '../test/fixtures';
import { createSearch, MAX_RESULTS } from './search';

const search = createSearch([agua, etanol, metano]);
const ids = (query: string, exclude?: Set<string>) => search(query, exclude).map((m) => m.id);

describe('search', () => {
  it('ignora acentos e maiúsculas', () => {
    expect(ids('AGUA')).toEqual(['agua']);
    expect(ids('álcool')).toEqual(['etanol']);
  });

  it('encontra por sinônimo e por trecho no meio', () => {
    expect(ids('methane')).toEqual(['metano']);
    expect(ids('tano')).toEqual(['etanol', 'metano']);
  });

  it('prioriza prefixo sobre trecho no meio', () => {
    expect(ids('eta')).toEqual(['etanol', 'metano']);
    expect(ids('meta')).toEqual(['metano']);
  });

  it('exclui ids informados e devolve vazio para consulta vazia', () => {
    expect(ids('a', new Set(['agua']))).toEqual(['etanol', 'metano']);
    expect(ids('   ')).toEqual([]);
  });

  it('limita o número de resultados', () => {
    const many = Array.from({ length: 20 }, (_, i) =>
      makeMolecule({ id: `m${i}`, name: `Mol ${i}`, synonyms: [] }),
    );
    expect(createSearch(many)('mol')).toHaveLength(MAX_RESULTS);
  });
});

describe('search: nome principal antes de sinônimo', () => {
  it('coloca prefixo do nome antes de prefixo de sinônimo', () => {
    const bicarbonato = makeMolecule({
      id: 'bicarbonato',
      name: 'Bicarbonato de sódio',
      synonyms: ['hidrogenocarbonato de sódio'],
    });
    const hidrogenio = makeMolecule({ id: 'hidrogenio', name: 'Hidrogênio', synonyms: [] });
    const ids = createSearch([bicarbonato, hidrogenio])('hidrog').map((m) => m.id);
    expect(ids).toEqual(['hidrogenio', 'bicarbonato']);
  });
});

describe('search: fórmula', () => {
  it('encontra pela fórmula molecular', () => {
    expect(createSearch([agua, etanol, metano])('h2o').map((m) => m.id)).toEqual(['agua']);
  });
});
