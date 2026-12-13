import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';
import { parse } from 'yaml';
import { z } from 'zod';
import { moleculeSourceSchema, type Molecule, type MoleculeSource } from '../src/data/schema';
import { atomCountOf, elementsOf, sameComposition } from '../src/data/formula';
import { fetchProps, loadCache, saveCache } from './lib/pubchem';
import { seededShuffle } from './lib/shuffle';
import { findDuplicates } from './lib/validate';

const SOURCE_DIR = new URL('../data/molecules/', import.meta.url);
const CACHE = new URL('../data/pubchem-cache.json', import.meta.url);
const OUT_MOLECULES = new URL('../src/data/molecules.json', import.meta.url);
const OUT_ORDER = new URL('../src/data/order.json', import.meta.url);
const ORDER_SEED = 20261127;

// Grava JSON no mesmo estilo do Prettier, para a CI não ver diferença.
async function writeJson(path: URL, data: unknown): Promise<void> {
  const config = (await resolveConfig(fileURLToPath(path))) ?? {};
  await writeFile(path, await format(JSON.stringify(data), { ...config, parser: 'json' }));
}

function fail(message: string): never {
  console.error(`\nERRO: ${message}`);
  process.exit(1);
}

async function readSources(): Promise<MoleculeSource[]> {
  const files = (await readdir(SOURCE_DIR)).filter((f) => f.endsWith('.yaml')).sort();
  const sources: MoleculeSource[] = [];
  for (const file of files) {
    const raw: unknown = parse(await readFile(new URL(file, SOURCE_DIR), 'utf8'));
    const parsed = z.array(moleculeSourceSchema).safeParse(raw);
    if (!parsed.success) {
      const lines = parsed.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`);
      fail(`${file} inválido:\n${lines.join('\n')}`);
    }
    sources.push(...parsed.data);
  }
  return sources;
}

// Mantém a ordem já publicada e só embaralha as moléculas novas no final.
async function buildOrder(ids: string[]): Promise<string[]> {
  let previous: string[] = [];
  try {
    previous = (JSON.parse(await readFile(OUT_ORDER, 'utf8')) as string[]).filter((id) =>
      ids.includes(id),
    );
  } catch {
    previous = [];
  }
  const added = ids.filter((id) => !previous.includes(id));
  return [...previous, ...seededShuffle(added, ORDER_SEED + previous.length)];
}

async function main() {
  const sources = await readSources();

  const duplicates = findDuplicates(sources);
  if (duplicates.length) fail(`duplicatas:\n  ${duplicates.join('\n  ')}`);

  const cache = await loadCache(CACHE);
  const molecules: Molecule[] = [];
  const mismatches: string[] = [];

  for (const source of sources) {
    const props = await fetchProps(source.pubchemCid, cache);
    if (!sameComposition(source.formula, props.formula)) {
      mismatches.push(
        `${source.id}: fórmula ${source.formula} difere do PubChem (${props.formula}, "${props.title}")`,
      );
      continue;
    }
    molecules.push({
      ...source,
      molarMass: props.molarMass,
      smiles: props.smiles,
      elements: elementsOf(source.formula),
      atomCount: atomCountOf(source.formula),
    });
    console.log(`ok  ${source.id.padEnd(28)} ${props.formula.padEnd(14)} ${props.molarMass} g/mol`);
  }

  await saveCache(CACHE, cache);
  if (mismatches.length) fail(`fórmulas diferentes:\n  ${mismatches.join('\n  ')}`);

  await writeJson(OUT_MOLECULES, molecules);
  const order = await buildOrder(molecules.map((m) => m.id));
  await writeJson(OUT_ORDER, order);

  console.log(`\n${molecules.length} moléculas gravadas.`);
}

main().catch((error) => fail(error instanceof Error ? error.message : String(error)));
