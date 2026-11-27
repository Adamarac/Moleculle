import { normalize } from './normalize';
import type { Molecule } from './schema';

interface Entry {
  molecule: Molecule;
  terms: string[];
}

export const MAX_RESULTS = 8;

// Devolve uma função de busca; prefixo vale mais que trecho no meio do nome.
export function createSearch(molecules: readonly Molecule[]) {
  const entries: Entry[] = molecules.map((molecule) => ({
    molecule,
    terms: [molecule.name, ...molecule.synonyms].map(normalize),
  }));

  return function search(query: string, exclude: ReadonlySet<string> = new Set()): Molecule[] {
    const q = normalize(query);
    if (!q) return [];

    const scored: { molecule: Molecule; score: number }[] = [];
    for (const { molecule, terms } of entries) {
      if (exclude.has(molecule.id)) continue;
      let score = Infinity;
      for (const term of terms) {
        if (term.startsWith(q)) score = Math.min(score, 0);
        else if (term.includes(q)) score = Math.min(score, 1);
      }
      if (score < Infinity) scored.push({ molecule, score });
    }

    return scored
      .sort((a, b) => a.score - b.score || a.molecule.name.localeCompare(b.molecule.name))
      .slice(0, MAX_RESULTS)
      .map((s) => s.molecule);
  };
}
