import { readFile, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { z } from 'zod';
import { moleculeSourceSchema, type Molecule } from '../src/data/schema';
import { atomCountOf, elementsOf, sameComposition } from './lib/formula';
import { fetchProps, loadCache, saveCache } from './lib/pubchem';
import { seededShuffle } from './lib/shuffle';
import { findDuplicates } from './lib/validate';

const SOURCE = new URL('../data/molecules.yaml', import.meta.url);
const CACHE = new URL('../data/pubchem-cache.json', import.meta.url);
const OUT_MOLECULES = new URL('../src/data/molecules.json', import.meta.url);
const OUT_ORDER = new URL('../src/data/order.json', import.meta.url);
const ORDER_SEED = 20261127;

function fail(message: string): never {
  console.error(`\nERRO: ${message}`);
  process.exit(1);
}

async function main() {
  const raw: unknown = parse(await readFile(SOURCE, 'utf8'));
  const parsed = z.array(moleculeSourceSchema).safeParse(raw);
  if (!parsed.success) {
    const lines = parsed.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`);
    fail(`YAML inválido:\n${lines.join('\n')}`);
  }
  const sources = parsed.data;

  const duplicates = findDuplicates(sources);
  if (duplicates.length) fail(`duplicatas:\n  ${duplicates.join('\n  ')}`);

  const cache = await loadCache(CACHE);
  const molecules: Molecule[] = [];

  for (const source of sources) {
    const props = await fetchProps(source.pubchemCid, cache);
    if (!sameComposition(source.formula, props.formula)) {
      fail(`${source.id}: fórmula ${source.formula} difere do PubChem (${props.formula})`);
    }
    molecules.push({
      ...source,
      molarMass: props.molarMass,
      smiles: props.smiles,
      elements: elementsOf(source.formula),
      atomCount: atomCountOf(source.formula),
    });
    console.log(`ok  ${source.id.padEnd(24)} ${props.formula.padEnd(12)} ${props.molarMass} g/mol`);
  }

  await saveCache(CACHE, cache);
  await writeFile(OUT_MOLECULES, JSON.stringify(molecules, null, 2) + '\n');

  const order = seededShuffle(
    molecules.map((m) => m.id),
    ORDER_SEED,
  );
  await writeFile(OUT_ORDER, JSON.stringify(order, null, 2) + '\n');

  console.log(`\n${molecules.length} moléculas gravadas.`);
}

main().catch((error) => fail(error instanceof Error ? error.message : String(error)));
