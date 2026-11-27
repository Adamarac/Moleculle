import { readFile, writeFile } from 'node:fs/promises';

export interface PubchemProps {
  formula: string;
  molarMass: number;
  smiles: string;
  title: string;
}

type Cache = Record<string, PubchemProps>;

const BASE = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid';
const PROPS = 'MolecularFormula,MolecularWeight,SMILES,Title';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function loadCache(path: URL): Promise<Cache> {
  try {
    return JSON.parse(await readFile(path, 'utf8')) as Cache;
  } catch {
    return {};
  }
}

export async function saveCache(path: URL, cache: Cache): Promise<void> {
  const sorted = Object.fromEntries(
    Object.entries(cache).sort(([a], [b]) => Number(a) - Number(b)),
  );
  await writeFile(path, JSON.stringify(sorted, null, 2) + '\n');
}

// Busca no PubChem só o que ainda não está no cache; respeita o limite de 5 pedidos/s.
export async function fetchProps(cid: number, cache: Cache): Promise<PubchemProps> {
  const cached = cache[String(cid)];
  if (cached) return cached;

  const response = await fetch(`${BASE}/${cid}/property/${PROPS}/JSON`);
  if (!response.ok) throw new Error(`PubChem respondeu ${response.status} para o CID ${cid}`);

  const body = (await response.json()) as {
    PropertyTable: {
      Properties: {
        MolecularFormula: string;
        MolecularWeight: string;
        SMILES: string;
        Title: string;
      }[];
    };
  };
  const p = body.PropertyTable.Properties[0];
  const props: PubchemProps = {
    formula: p.MolecularFormula,
    molarMass: Number(p.MolecularWeight),
    smiles: p.SMILES,
    title: p.Title,
  };
  cache[String(cid)] = props;
  await sleep(250);
  return props;
}
