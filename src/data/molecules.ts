import type { Molecule } from './schema';
import moleculesJson from './molecules.json';
import orderJson from './order.json';

export const molecules = moleculesJson as Molecule[];
export const order = orderJson as string[];

const byId = new Map(molecules.map((m) => [m.id, m]));

export function getMolecule(id: string): Molecule {
  const molecule = byId.get(id);
  if (!molecule) throw new Error(`Molécula desconhecida: ${id}`);
  return molecule;
}
