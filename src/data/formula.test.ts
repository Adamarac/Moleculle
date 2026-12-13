import { atomCountOf, elementsOf, parseFormula, sameComposition } from './formula';

describe('parseFormula', () => {
  it('conta elementos simples', () => {
    expect(parseFormula('C8H10N4O2')).toEqual({ C: 8, H: 10, N: 4, O: 2 });
  });

  it('entende elementos de duas letras e sem número', () => {
    expect(parseFormula('NaCl')).toEqual({ Na: 1, Cl: 1 });
  });

  it('entende parênteses', () => {
    expect(parseFormula('Ca(OH)2')).toEqual({ Ca: 1, O: 2, H: 2 });
  });

  it('rejeita fórmulas inválidas', () => {
    expect(() => parseFormula('h2o')).toThrow();
    expect(() => parseFormula('')).toThrow();
    expect(() => parseFormula('C(H')).toThrow();
    expect(() => parseFormula('CH)2')).toThrow();
  });
});

describe('derivados da fórmula', () => {
  it('lista elementos em ordem alfabética', () => {
    expect(elementsOf('H2SO4')).toEqual(['H', 'O', 'S']);
  });

  it('soma o total de átomos', () => {
    expect(atomCountOf('C6H12O6')).toBe(24);
  });

  it('compara composição ignorando a ordem dos elementos', () => {
    expect(sameComposition('NaCl', 'ClNa')).toBe(true);
    expect(sameComposition('H2O', 'H2O2')).toBe(false);
  });
});
