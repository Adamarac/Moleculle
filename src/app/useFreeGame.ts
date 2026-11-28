import { useState } from 'react';
import { getMolecule, molecules } from '../data/molecules';
import { makeGuess } from '../game/compare';
import type { Guess } from '../game/types';
import { loadFreeGame, saveFreeGame, type FreeGame } from '../storage/progress';

// Sorteia uma molécula diferente da anterior.
export function pickRandomId(exclude?: string, random = Math.random): string {
  const pool = molecules.filter((m) => m.id !== exclude);
  return pool[Math.floor(random() * pool.length)].id;
}

// Salva na hora para que recarregar a página mantenha a mesma molécula.
function freshGame(previous?: string): FreeGame {
  const game = { secretId: pickRandomId(previous), guesses: [], won: false };
  saveFreeGame(game);
  return game;
}

export function useFreeGame() {
  const [game, setGame] = useState<FreeGame>(() => loadFreeGame() ?? freshGame());
  const secret = getMolecule(game.secretId);

  function update(next: FreeGame) {
    saveFreeGame(next);
    setGame(next);
  }

  function guess(id: string): boolean {
    if (game.won || game.guesses.includes(id)) return false;
    const won = id === secret.id;
    update({ ...game, guesses: [...game.guesses, id], won });
    return won;
  }

  function newGame() {
    update(freshGame(game.secretId));
  }

  const guesses: Guess[] = game.guesses.map((id) => makeGuess(getMolecule(id), secret)).reverse();

  return {
    secret,
    guesses,
    guessedIds: new Set(game.guesses),
    won: game.won,
    guess,
    newGame,
  };
}
