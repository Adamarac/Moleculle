import { agua, etanol } from '../test/fixtures';
import { makeGuess } from './compare';
import { shareText } from './share';

describe('shareText', () => {
  it('monta cabeçalho, uma linha por chute e o link', () => {
    const guesses = [makeGuess(agua, etanol), makeGuess(etanol, etanol)];
    const text = shareText('#42', guesses, 'https://exemplo.test');
    const lines = text.split('\n');

    expect(lines[0]).toBe('Moleculle #42  2 chutes');
    expect(lines[1]).toBe('🟥🟥🟨⬆️⬆️🟩🟩🟩🟨');
    expect(lines[2]).toBe('🟩'.repeat(9));
    expect(lines[3]).toBe('https://exemplo.test');
  });

  it('usa singular para um chute e aceita o rótulo do modo livre', () => {
    expect(
      shareText('livre', [makeGuess(agua, agua)]).startsWith('Moleculle livre  1 chute\n'),
    ).toBe(true);
  });
});
