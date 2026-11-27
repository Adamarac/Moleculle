import { getMolecule, molecules, order } from './molecules';

describe('banco de moléculas', () => {
  it('tem a ordem do dia cobrindo todas as moléculas', () => {
    expect(order).toHaveLength(molecules.length);
    expect(new Set(order)).toEqual(new Set(molecules.map((m) => m.id)));
  });

  it('busca por id e falha para id desconhecido', () => {
    expect(getMolecule('agua').name).toBe('Água');
    expect(() => getMolecule('unobtanio')).toThrow();
  });
});
