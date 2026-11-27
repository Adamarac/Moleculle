import { seededShuffle } from './shuffle';

describe('seededShuffle', () => {
  const items = ['a', 'b', 'c', 'd', 'e', 'f'];

  it('é determinístico para a mesma semente', () => {
    expect(seededShuffle(items, 42)).toEqual(seededShuffle(items, 42));
  });

  it('muda com a semente', () => {
    expect(seededShuffle(items, 1)).not.toEqual(seededShuffle(items, 2));
  });

  it('mantém todos os itens e não altera o original', () => {
    const copy = [...items];
    const result = seededShuffle(items, 7);
    expect([...result].sort()).toEqual(copy);
    expect(items).toEqual(copy);
  });
});
