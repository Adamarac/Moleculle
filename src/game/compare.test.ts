import { agua, etanol, metano } from '../test/fixtures';
import { compare, makeGuess } from './compare';
import { ATTRIBUTES } from './config';
import type { AttributeKey } from './types';

function pick(guess: typeof agua, secret: typeof agua, attribute: AttributeKey) {
  return compare(guess, secret).find((f) => f.attribute === attribute)!;
}

describe('compare', () => {
  it('segue a ordem das colunas configuradas', () => {
    expect(compare(agua, etanol).map((f) => f.attribute)).toEqual(ATTRIBUTES);
  });

  it('acerta tudo quando a molécula é a mesma', () => {
    const feedback = compare(agua, agua);
    expect(feedback.every((f) => f.status === 'correct')).toBe(true);
    expect(feedback.every((f) => f.direction === undefined)).toBe(true);
  });

  it('categórico: igual é correct, diferente é wrong', () => {
    expect(pick(agua, etanol, 'polarity').status).toBe('correct');
    expect(pick(agua, etanol, 'classification').status).toBe('wrong');
    expect(pick(agua, etanol, 'classification').value).toBe('inorganica');
  });

  it('conjunto: igual, parcial ou disjunto', () => {
    expect(pick(agua, agua, 'elements').status).toBe('correct');
    expect(pick(agua, etanol, 'elements').status).toBe('partial');
    expect(pick(agua, metano, 'uses').status).toBe('wrong');
  });

  it('conjunto: subconjunto conta como parcial', () => {
    expect(pick(metano, etanol, 'elements').status).toBe('partial');
  });

  it('numérico: seta aponta para o valor da secreta', () => {
    expect(pick(agua, etanol, 'atomCount')).toMatchObject({ status: 'wrong', direction: 'higher' });
    expect(pick(etanol, agua, 'atomCount')).toMatchObject({ status: 'wrong', direction: 'lower' });
  });

  it('numérico: massa molar perto da secreta é parcial', () => {
    expect(pick(agua, metano, 'molarMass')).toMatchObject({
      status: 'partial',
      direction: 'lower',
    });
    expect(pick(agua, etanol, 'molarMass')).toMatchObject({ status: 'wrong', direction: 'higher' });
  });
});

describe('makeGuess', () => {
  it('marca o acerto e guarda o id do chute', () => {
    expect(makeGuess(agua, agua)).toMatchObject({ moleculeId: 'agua', isCorrect: true });
    expect(makeGuess(agua, etanol).isCorrect).toBe(false);
  });
});
