import { etanol, makeMolecule } from '../test/fixtures';
import { hintText, nextHint, scrambledFormula, unlockedHints } from './hints';

describe('hints', () => {
  it('libera dicas conforme o número de chutes', () => {
    expect(unlockedHints(0)).toEqual([]);
    expect(unlockedHints(5)).toEqual(['formula']);
    expect(unlockedHints(8)).toEqual(['formula', 'firstLetter']);
    expect(unlockedHints(99)).toHaveLength(4);
  });

  it('informa a próxima dica e quanto falta', () => {
    expect(nextHint(3)).toEqual({ key: 'formula', remaining: 2 });
    expect(nextHint(5)).toEqual({ key: 'firstLetter', remaining: 3 });
    expect(nextHint(16)).toBeNull();
  });

  it('embaralha a fórmula em ordem alfabética com contagens', () => {
    expect(scrambledFormula(etanol)).toBe('2 C, 6 H, 1 O');
    expect(scrambledFormula(makeMolecule({ formula: 'NaCl' }))).toBe('1 Cl, 1 Na');
  });

  it('gera o texto de cada dica', () => {
    expect(hintText('formula', etanol)).toBe('2 C, 6 H, 1 O');
    expect(hintText('firstLetter', etanol)).toBe('E');
    expect(hintText('structure', etanol)).toBe('CCO');
    expect(hintText('description', etanol)).toBe(etanol.description);
  });
});
