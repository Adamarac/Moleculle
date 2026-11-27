import { dailyMoleculeId, dateKey, dayIndex, dayNumber, msUntilNextDay } from './daily';

const epoch = new Date(2026, 10, 27, 10, 30);
const order = ['a', 'b', 'c'];

describe('daily', () => {
  it('começa no dia zero na data de início', () => {
    expect(dayIndex(epoch)).toBe(0);
    expect(dayNumber(epoch)).toBe(1);
  });

  it('avança um por dia e ignora a hora', () => {
    expect(dayIndex(new Date(2026, 10, 28, 0, 0, 1))).toBe(1);
    expect(dayIndex(new Date(2026, 10, 28, 23, 59))).toBe(1);
    expect(dayIndex(new Date(2026, 11, 27))).toBe(30);
  });

  it('percorre a ordem e volta ao começo', () => {
    expect(dailyMoleculeId(order, epoch)).toBe('a');
    expect(dailyMoleculeId(order, new Date(2026, 10, 29))).toBe('c');
    expect(dailyMoleculeId(order, new Date(2026, 10, 30))).toBe('a');
  });

  it('não quebra antes da data de início', () => {
    expect(dailyMoleculeId(order, new Date(2026, 10, 26))).toBe('c');
  });

  it('gera chave de data local com zeros à esquerda', () => {
    expect(dateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('calcula o tempo até a próxima meia-noite', () => {
    expect(msUntilNextDay(new Date(2026, 11, 1, 23, 0))).toBe(3_600_000);
  });
});
