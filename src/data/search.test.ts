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
