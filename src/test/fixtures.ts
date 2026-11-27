import type { Molecule } from '../data/schema';

export function makeMolecule(overrides: Partial<Molecule> = {}): Molecule {
  return {
    id: 'agua',
    name: 'Água',
    synonyms: ['water'],
    formula: 'H2O',
    pubchemCid: 962,
    classification: 'inorganica',
    functionalClasses: ['oxido'],
    state25C: 'liquido',
    polarity: 'polar',
    acidBase: 'neutro',
    uses: ['biologico', 'alimento'],
    description: 'O solvente universal.',
    difficulty: 1,
    molarMass: 18.015,
    smiles: 'O',
    elements: ['H', 'O'],
    atomCount: 3,
    ...overrides,
  };
}

export const agua = makeMolecule();

export const etanol = makeMolecule({
  id: 'etanol',
  name: 'Etanol',
  synonyms: ['álcool etílico', 'ethanol'],
  formula: 'C2H6O',
  pubchemCid: 702,
  classification: 'organica',
  functionalClasses: ['alcool'],
  polarity: 'polar',
  uses: ['combustivel', 'alimento'],
  description: 'O álcool das bebidas.',
  molarMass: 46.07,
  smiles: 'CCO',
  elements: ['C', 'H', 'O'],
  atomCount: 9,
});

export const metano = makeMolecule({
  id: 'metano',
  name: 'Metano',
  synonyms: ['gás natural', 'methane'],
  formula: 'CH4',
  pubchemCid: 297,
  classification: 'organica',
  functionalClasses: ['hidrocarboneto', 'alcano'],
  state25C: 'gas',
  polarity: 'apolar',
  uses: ['combustivel'],
  description: 'Principal componente do gás natural.',
  molarMass: 16.043,
  smiles: 'C',
  elements: ['C', 'H'],
  atomCount: 5,
});
