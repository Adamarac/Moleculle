import { moleculeSourceSchema } from './schema';

const valid = {
  id: 'cafeina',
  name: 'Cafeína',
  synonyms: ['caffeine'],
  formula: 'C8H10N4O2',
  pubchemCid: 2519,
  classification: 'organica',
  functionalClasses: ['alcaloide'],
  state25C: 'solido',
  polarity: 'polar',
  acidBase: 'basico',
  uses: ['alimento'],
  description: 'Estimulante do café.',
  difficulty: 1,
};

describe('moleculeSourceSchema', () => {
  it('aceita uma molécula válida', () => {
    expect(moleculeSourceSchema.safeParse(valid).success).toBe(true);
  });

  it('rejeita id fora do padrão, enum inválido e campo desconhecido', () => {
    expect(moleculeSourceSchema.safeParse({ ...valid, id: 'Cafeína' }).success).toBe(false);
    expect(moleculeSourceSchema.safeParse({ ...valid, state25C: 'plasma' }).success).toBe(false);
    expect(moleculeSourceSchema.safeParse({ ...valid, cor: 'azul' }).success).toBe(false);
  });
});
