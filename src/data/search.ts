import { normalize } from './normalize';
import type { Molecule } from './schema';

interface Entry {
  molecule: Molecule;
  name: string;
  synonyms: string[];
}

export const MAX_RESULTS = 8;

// Pontuação: prefixo do nome < prefixo de sinônimo < trecho do nome < trecho de sinônimo.
function score(q: string, entry: Entry): number {
  if (entry.name.startsWith(q)) return 0;
  if (entry.synonyms.some((s) => s.startsWith(q))) return 1;
  if (entry.name.includes(q)) return 2;
  if (entry.synonyms.some((s) => s.includes(q))) return 3;
  return Infinity;
}

export function createSearch(molecules: readonly Molecule[]) {
  const entries: Entry[] = molecules.map((molecule) => ({
    molecule,
    name: normalize(molecule.name),
    synonyms: [...molecule.synonyms, molecule.formula].map(normalize),
  }));

  return function search(query: string, exclude: ReadonlySet<string> = new Set()): Molecule[] {
    const q = normalize(query);
    if (!q) return [];

    return entries
      .filter((e) => !exclude.has(e.molecule.id))
      .map((e) => ({ molecule: e.molecule, score: score(q, e) }))
      .filter((s) => s.score < Infinity)
      .sort((a, b) => a.score - b.score || a.molecule.name.localeCompare(b.molecule.name))
      .slice(0, MAX_RESULTS)
      .map((s) => s.molecule);
  };
}
