import { computeStats, emptyState, getDay, loadState, saveState, withGuess } from './progress';

describe('withGuess', () => {
  it('registra chutes sem alterar o estado original', () => {
    const s0 = emptyState();
    const s1 = withGuess(s0, '2026-12-01', 'agua', false);
    const s2 = withGuess(s1, '2026-12-01', 'etanol', true);
    expect(getDay(s0, '2026-12-01').guesses).toEqual([]);
    expect(getDay(s2, '2026-12-01')).toEqual({ guesses: ['agua', 'etanol'], won: true });
  });

  it('ignora chute repetido e chutes depois da vitória', () => {
    const s1 = withGuess(emptyState(), 'd', 'agua', false);
    expect(withGuess(s1, 'd', 'agua', false)).toBe(s1);
    const s2 = withGuess(s1, 'd', 'etanol', true);
    expect(withGuess(s2, 'd', 'metano', false)).toBe(s2);
  });
});

describe('loadState / saveState', () => {
  beforeEach(() => localStorage.clear());

  it('faz ida e volta pelo localStorage', () => {
    const state = withGuess(emptyState(), 'd', 'agua', true);
    saveState(state);
    expect(loadState()).toEqual(state);
  });

  it('volta ao estado vazio com dados inválidos ou de outra versão', () => {
    localStorage.setItem('moleculle:v1', '{not json');
    expect(loadState()).toEqual(emptyState());
    localStorage.setItem('moleculle:v1', JSON.stringify({ schemaVersion: 2, games: {} }));
    expect(loadState()).toEqual(emptyState());
  });
});

describe('computeStats', () => {
  function stateWith(days: Record<string, number>) {
    let state = emptyState();
    for (const [key, n] of Object.entries(days)) {
      for (let i = 1; i <= n; i++) state = withGuess(state, key, `m${i}`, i === n);
    }
    return state;
  }

  it('zera tudo sem partidas', () => {
    expect(computeStats(emptyState(), '2026-12-05')).toEqual({
      played: 0,
      totalGuesses: 0,
      average: 0,
      best: 0,
      streak: 0,
      maxStreak: 0,
    });
  });

  it('calcula média, melhor e sequências', () => {
    const state = stateWith({ '2026-12-01': 4, '2026-12-02': 2, '2026-12-04': 6, '2026-12-05': 3 });
    expect(computeStats(state, '2026-12-05')).toEqual({
      played: 4,
      totalGuesses: 15,
      average: 3.75,
      best: 2,
      streak: 2,
      maxStreak: 2,
    });
  });

  it('mantém a sequência se o último acerto foi ontem, mas zera se foi antes', () => {
    const state = stateWith({ '2026-12-03': 1, '2026-12-04': 1 });
    expect(computeStats(state, '2026-12-05').streak).toBe(2);
    expect(computeStats(state, '2026-12-06').streak).toBe(0);
  });
});

describe('modo livre', () => {
  beforeEach(() => localStorage.clear());

  it('faz ida e volta e devolve null sem partida ou com dados inválidos', async () => {
    const { loadFreeGame, saveFreeGame } = await import('./progress');
    expect(loadFreeGame()).toBeNull();
    saveFreeGame({ secretId: 'agua', guesses: ['etanol'], won: false });
    expect(loadFreeGame()).toEqual({ secretId: 'agua', guesses: ['etanol'], won: false });
    localStorage.setItem('moleculle:free:v1', '{"guesses":"x"}');
    expect(loadFreeGame()).toBeNull();
  });
});
