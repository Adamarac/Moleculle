import type { Molecule } from '../data/schema';
import { ATTRIBUTES, TOLERANCE } from './config';
import type { AttributeFeedback, AttributeKey, Guess } from './types';

function categorical(attribute: AttributeKey, guess: string, secret: string): AttributeFeedback {
  return { attribute, status: guess === secret ? 'correct' : 'wrong', value: guess };
}

function set(attribute: AttributeKey, guess: string[], secret: string[]): AttributeFeedback {
  const common = guess.filter((item) => secret.includes(item));
  const equal = common.length === guess.length && guess.length === secret.length;
  const status = equal ? 'correct' : common.length > 0 ? 'partial' : 'wrong';
  return { attribute, status, value: guess };
}

function numeric(
  attribute: AttributeKey,
  guess: number,
  secret: number,
  tolerance: number,
): AttributeFeedback {
  if (guess === secret) return { attribute, status: 'correct', value: guess };
  const close = tolerance > 0 && Math.abs(guess - secret) <= tolerance;
  return {
    attribute,
    status: close ? 'partial' : 'wrong',
    direction: secret > guess ? 'higher' : 'lower',
    value: guess,
  };
}

const rules: Record<AttributeKey, (g: Molecule, s: Molecule) => AttributeFeedback> = {
  classification: (g, s) => categorical('classification', g.classification, s.classification),
  functionalClasses: (g, s) => set('functionalClasses', g.functionalClasses, s.functionalClasses),
  elements: (g, s) => set('elements', g.elements, s.elements),
  atomCount: (g, s) => numeric('atomCount', g.atomCount, s.atomCount, TOLERANCE.atomCount),
  molarMass: (g, s) => numeric('molarMass', g.molarMass, s.molarMass, TOLERANCE.molarMass),
  state25C: (g, s) => categorical('state25C', g.state25C, s.state25C),
  polarity: (g, s) => categorical('polarity', g.polarity, s.polarity),
  acidBase: (g, s) => categorical('acidBase', g.acidBase, s.acidBase),
  uses: (g, s) => set('uses', g.uses, s.uses),
};

export function compare(guess: Molecule, secret: Molecule): AttributeFeedback[] {
  return ATTRIBUTES.map((attribute) => rules[attribute](guess, secret));
}

export function makeGuess(guess: Molecule, secret: Molecule): Guess {
  return {
    moleculeId: guess.id,
    feedback: compare(guess, secret),
    isCorrect: guess.id === secret.id,
  };
}
