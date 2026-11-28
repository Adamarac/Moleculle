const KEY = 'moleculle:v1';
const DAY_MS = 86_400_000;

export interface DayGame {
  guesses: string[];
  won: boolean;
}

export interface SavedState {
  schemaVersion: 1;
  games: Record<string, DayGame>;
}

export interface Stats {
  played: number;
  totalGuesses: number;
  average: number;
  best: number;
  streak: number;
  maxStreak: number;
}

const EMPTY_DAY: DayGame = { guesses: [], won: false };

export function emptyState(): SavedState {
  return { schemaVersion: 1, games: {} };
}

export function loadState(storage: Storage = localStorage): SavedState {
  try {
    const raw = storage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    if (parsed.schemaVersion !== 1 || typeof parsed.games !== 'object') return emptyState();
    return { schemaVersion: 1, games: parsed.games ?? {} };
  } catch {
    return emptyState();
  }
}

export function saveState(state: SavedState, storage: Storage = localStorage): void {
  storage.setItem(KEY, JSON.stringify(state));
}

export function getDay(state: SavedState, key: string): DayGame {
  return state.games[key] ?? EMPTY_DAY;
}

// Devolve um novo estado com o chute registrado; nunca altera o original.
export function withGuess(state: SavedState, key: string, id: string, won: boolean): SavedState {
  const day = getDay(state, key);
  if (day.won || day.guesses.includes(id)) return state;
  return {
    ...state,
    games: { ...state.games, [key]: { guesses: [...day.guesses, id], won } },
  };
}

function keyToTime(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function keyFromTime(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}

export function computeStats(state: SavedState, todayKey: string): Stats {
  const wonKeys = Object.keys(state.games)
    .filter((k) => state.games[k].won)
    .sort();
  const counts = wonKeys.map((k) => state.games[k].guesses.length);
  const totalGuesses = counts.reduce((a, b) => a + b, 0);

  let maxStreak = 0;
  let run = 0;
  let previous: number | null = null;
  for (const key of wonKeys) {
    const time = keyToTime(key);
    run = previous !== null && time - previous === DAY_MS ? run + 1 : 1;
    maxStreak = Math.max(maxStreak, run);
    previous = time;
  }

  // A sequência atual só vale se o último acerto foi hoje ou ontem.
  let streak = 0;
  let cursor = keyToTime(todayKey);
  if (!state.games[todayKey]?.won) cursor -= DAY_MS;
  while (state.games[keyFromTime(cursor)]?.won) {
    streak++;
    cursor -= DAY_MS;
  }

  return {
    played: wonKeys.length,
    totalGuesses,
    average: wonKeys.length ? totalGuesses / wonKeys.length : 0,
    best: counts.length ? Math.min(...counts) : 0,
    streak,
    maxStreak,
  };
}

const FREE_KEY = 'moleculle:free:v1';

export interface FreeGame {
  secretId: string;
  guesses: string[];
  won: boolean;
}

export function loadFreeGame(storage: Storage = localStorage): FreeGame | null {
  try {
    const raw = storage.getItem(FREE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FreeGame>;
    if (typeof parsed.secretId !== 'string' || !Array.isArray(parsed.guesses)) return null;
    return { secretId: parsed.secretId, guesses: parsed.guesses, won: parsed.won === true };
  } catch {
    return null;
  }
}

export function saveFreeGame(game: FreeGame, storage: Storage = localStorage): void {
  storage.setItem(FREE_KEY, JSON.stringify(game));
}
