import type { Molecule } from '../data/schema';
import { HINT_THRESHOLDS } from './config';
import type { HintKey } from './types';

export function unlockedHints(guessCount: number): HintKey[] {
  return HINT_THRESHOLDS.filter((h) => guessCount >= h.after).map((h) => h.key);
}

// Próxima dica ainda bloqueada e quantos chutes faltam para ela.
export function nextHint(guessCount: number): { key: HintKey; remaining: number } | null {
  const next = HINT_THRESHOLDS.find((h) => guessCount < h.after);
  return next ? { key: next.key, remaining: next.after - guessCount } : null;
}

export function scrambledFormula(molecule: Molecule): string {
  const counts = molecule.formula.match(/[A-Z][a-z]?\d*/g) ?? [];
  const parts = counts
    .map((token) => {
      const element = token.match(/[A-Za-z]+/)![0];
      const count = token.slice(element.length) || '1';
      return { element, count };
    })
    .sort((a, b) => a.element.localeCompare(b.element));
  return parts.map((p) => `${p.count} ${p.element}`).join(', ');
}

export function hintText(key: HintKey, secret: Molecule): string {
  switch (key) {
    case 'formula':
      return scrambledFormula(secret);
    case 'firstLetter':
      return secret.name[0].toUpperCase();
    case 'structure':
      return secret.smiles;
    case 'description':
      return secret.description;
  }
}
