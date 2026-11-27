import type { MoleculeSource } from '../../src/data/schema';
import { findDuplicates } from './validate';

function molecule(overrides: Partial<MoleculeSource>): MoleculeSource {
  return {
    id: 'agua',
    name: 'Água',
    synonyms: [],
    formula: 'H2O',
    pubchemCid: 962,
    classification: 'inorganica',
    functionalClasses: ['oxido'],
    state25C: 'liquido',
    polarity: 'polar',
    acidBase: 'neutro',
    uses: ['biologico'],
    description: 'x',
    difficulty: 1,
    ...overrides,
  };
}

describe('findDuplicates', () => {
  it('aceita lista sem repetições', () => {
    const list = [molecule({}), molecule({ id: 'etanol', name: 'Etanol', pubchemCid: 702 })];
    expect(findDuplicates(list)).toEqual([]);
  });

  it('detecta id, CID e nome repetidos, ignorando acentos', () => {
    const list = [
      molecule({}),
      molecule({ id: 'agua', name: 'Etanol', pubchemCid: 962 }),
      molecule({ id: 'metanol', name: 'Metanol', pubchemCid: 887, synonyms: ['agua'] }),
    ];
    const problems = findDuplicates(list);
    expect(problems.some((p) => p.includes('id repetido'))).toBe(true);
    expect(problems.some((p) => p.includes('pubchemCid 962'))).toBe(true);
    expect(problems.some((p) => p.includes('"agua"'))).toBe(true);
  });
});
