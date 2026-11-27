import { z } from 'zod';

export const CLASSIFICATIONS = ['organica', 'inorganica'] as const;
export const STATES = ['solido', 'liquido', 'gas'] as const;
export const POLARITIES = ['polar', 'apolar', 'ionico'] as const;
export const ACID_BASE = ['acido', 'basico', 'neutro', 'nao-se-aplica'] as const;
export const USES = [
  'medicamento',
  'alimento',
  'combustivel',
  'limpeza',
  'industria',
  'biologico',
  'agricultura',
  'cosmetico',
] as const;
export const FUNCTIONAL_CLASSES = [
  'hidrocarboneto',
  'alcano',
  'alceno',
  'alcino',
  'aromatico',
  'alcool',
  'fenol',
  'aldeido',
  'cetona',
  'acido-carboxilico',
  'ester',
  'eter',
  'amina',
  'amida',
  'aminoacido',
  'carboidrato',
  'alcaloide',
  'esteroide',
  'vitamina',
  'oxido',
  'acido',
  'base',
  'sal',
  'peroxido',
  'substancia-simples',
  'hidreto',
  'haleto',
  'nitro',
  'nitrila',
  'tiol',
  'terpeno',
  'acido-graxo',
  'nucleobase',
  'lactona',
] as const;

export const moleculeSourceSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'id deve ser kebab-case'),
  name: z.string().min(1),
  synonyms: z.array(z.string().min(1)).default([]),
  formula: z.string().min(1),
  pubchemCid: z.number().int().positive(),
  classification: z.enum(CLASSIFICATIONS),
  functionalClasses: z.array(z.enum(FUNCTIONAL_CLASSES)).min(1),
  state25C: z.enum(STATES),
  polarity: z.enum(POLARITIES),
  acidBase: z.enum(ACID_BASE),
  uses: z.array(z.enum(USES)).min(1),
  description: z.string().min(1),
  difficulty: z.number().int().min(1).max(3),
  notes: z.string().optional(),
});

export const moleculeSchema = moleculeSourceSchema.extend({
  molarMass: z.number().positive(),
  smiles: z.string().min(1),
  elements: z.array(z.string()).min(1),
  atomCount: z.number().int().positive(),
});

export type MoleculeSource = z.infer<typeof moleculeSourceSchema>;
export type Molecule = z.infer<typeof moleculeSchema>;
