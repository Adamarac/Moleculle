import type { AttributeKey, HintKey } from '../game/types';

export const attributeLabels: Record<AttributeKey, string> = {
  classification: 'Tipo',
  functionalClasses: 'Função',
  elements: 'Elementos',
  atomCount: 'Átomos',
  molarMass: 'Massa molar',
  state25C: 'Estado',
  polarity: 'Polaridade',
  acidBase: 'Ácido-base',
  uses: 'Uso',
};

export const attributeHelp: Record<AttributeKey, string> = {
  classification: 'Orgânica ou inorgânica',
  functionalClasses: 'Função ou classe química; amarelo se compartilha alguma',
  elements: 'Elementos presentes; amarelo se compartilha algum',
  atomCount: 'Total de átomos; a seta mostra se a secreta tem mais ou menos',
  molarMass: 'Em g/mol; amarelo se a diferença é de até 20',
  state25C: 'Estado físico a 25 °C e 1 atm',
  polarity: 'Polar, apolar ou iônico',
  acidBase: 'Comportamento em água',
  uses: 'Onde aparece no dia a dia; amarelo se compartilha algum',
};

export const hintLabels: Record<HintKey, string> = {
  formula: 'Fórmula embaralhada',
  firstLetter: 'Primeira letra',
  structure: 'Estrutura desfocada',
  description: 'Descrição',
};

export const statusLabels = {
  correct: 'certo',
  partial: 'parcial',
  wrong: 'errado',
  higher: 'a secreta tem mais',
  lower: 'a secreta tem menos',
};

const valueLabels: Record<string, string> = {
  organica: 'Orgânica',
  inorganica: 'Inorgânica',
  solido: 'Sólido',
  liquido: 'Líquido',
  gas: 'Gás',
  polar: 'Polar',
  apolar: 'Apolar',
  ionico: 'Iônico',
  acido: 'Ácido',
  basico: 'Básico',
  neutro: 'Neutro',
  'nao-se-aplica': 'Não se aplica',
  medicamento: 'Medicamento',
  alimento: 'Alimento',
  combustivel: 'Combustível',
  limpeza: 'Limpeza',
  industria: 'Indústria',
  biologico: 'Biológico',
  agricultura: 'Agricultura',
  cosmetico: 'Cosmético',
  hidrocarboneto: 'Hidrocarboneto',
  alcano: 'Alcano',
  alceno: 'Alceno',
  alcino: 'Alcino',
  aromatico: 'Aromático',
  alcool: 'Álcool',
  fenol: 'Fenol',
  aldeido: 'Aldeído',
  cetona: 'Cetona',
  'acido-carboxilico': 'Ácido carboxílico',
  ester: 'Éster',
  eter: 'Éter',
  amina: 'Amina',
  amida: 'Amida',
  aminoacido: 'Aminoácido',
  carboidrato: 'Carboidrato',
  alcaloide: 'Alcaloide',
  esteroide: 'Esteroide',
  vitamina: 'Vitamina',
  oxido: 'Óxido',
  base: 'Base',
  sal: 'Sal',
  peroxido: 'Peróxido',
  'substancia-simples': 'Substância simples',
  hidreto: 'Hidreto',
  haleto: 'Haleto',
  nitro: 'Nitrocomposto',
  nitrila: 'Nitrila',
  tiol: 'Tiol',
  terpeno: 'Terpeno',
  'acido-graxo': 'Ácido graxo',
  nucleobase: 'Base nitrogenada',
  lactona: 'Lactona',
};

export function label(value: string): string {
  return valueLabels[value] ?? value;
}

export function formatValue(attribute: AttributeKey, value: string | number | string[]): string {
  if (Array.isArray(value)) {
    return attribute === 'elements' ? value.join(', ') : value.map(label).join(', ');
  }
  if (typeof value === 'number') {
    return attribute === 'molarMass'
      ? value.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
      : String(value);
  }
  return label(value);
}
