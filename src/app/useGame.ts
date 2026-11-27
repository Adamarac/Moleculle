import { useState } from 'react';
import { getMolecule, order } from '../data/molecules';
import { makeGuess } from '../game/compare';
import { dailyMoleculeId, dateKey, dayNumber } from '../game/daily';
import type { Guess } from '../game/types';
import { computeStats, getDay, loadState, saveState, withGuess } from '../storage/progress';

export function useGame(now: Date) {
  const key = dateKey(now);
  const secret = getMolecule(dailyMoleculeId(order, now));
  const [state, setState] = useState(() => loadState());

  const day = getDay(state, key);
  const guesses: Guess[] = day.guesses.map((id) => makeGuess(getMolecule(id), secret)).reverse();

  function guess(id: string): boolean {
    const next = withGuess(state, key, id, id === secret.id);
    if (next !== state) {
      saveState(next);
      setState(next);
    }
    return id === secret.id;
  }

  return {
    secret,
    guesses,
    guessedIds: new Set(day.guesses),
    won: day.won,
    guess,
    dayNumber: dayNumber(now),
    stats: computeStats(state, key),
  };
}
