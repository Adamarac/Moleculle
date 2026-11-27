import type { MoleculeSource } from '../../src/data/schema';
import { normalize } from '../../src/data/normalize';

// Devolve uma mensagem por problema encontrado; lista vazia significa tudo certo.
export function findDuplicates(molecules: MoleculeSource[]): string[] {
  const problems: string[] = [];
  const ids = new Map<string, string>();
  const cids = new Map<number, string>();
  const names = new Map<string, string>();

  for (const m of molecules) {
    if (ids.has(m.id)) problems.push(`id repetido: ${m.id}`);
    ids.set(m.id, m.id);

    if (cids.has(m.pubchemCid)) {
      problems.push(`pubchemCid ${m.pubchemCid} repetido em ${cids.get(m.pubchemCid)} e ${m.id}`);
    }
    cids.set(m.pubchemCid, m.id);

    for (const raw of [m.name, ...m.synonyms]) {
      const key = normalize(raw);
      const owner = names.get(key);
      if (owner && owner !== m.id) problems.push(`nome "${raw}" usado em ${owner} e ${m.id}`);
      names.set(key, m.id);
    }
  }
  return problems;
}
