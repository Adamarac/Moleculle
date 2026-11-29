import type { AttributeKey, HintKey } from './types';

// Ordem das colunas na grade de feedback.
export const ATTRIBUTES: readonly AttributeKey[] = [
  'classification',
  'functionalClasses',
  'elements',
  'atomCount',
  'molarMass',
  'state25C',
  'polarity',
  'acidBase',
  'uses',
];

// Diferença máxima para o feedback amarelo; zero desliga o amarelo.
export const TOLERANCE = {
  molarMass: 20,
  atomCount: 0,
} as const;

// Número de chutes a partir do qual cada dica é liberada.
export const HINT_THRESHOLDS: readonly { key: HintKey; after: number }[] = [
  { key: 'formula', after: 5 },
  { key: 'firstLetter', after: 8 },
  { key: 'structure', after: 12 },
  { key: 'description', after: 16 },
];

// Data do Moleculle #1, no calendário local do jogador.
export const EPOCH = { year: 2026, month: 11, day: 27 };

// Definida no vite.config.ts a partir de VITE_SITE_URL.
export const SITE_URL = import.meta.env.VITE_SITE_URL;
