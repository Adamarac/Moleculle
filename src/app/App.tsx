import { useState } from 'react';
import { AdSlot } from '../ads/AdSlot';
import { ADSENSE_SLOT_MAIN } from '../ads/config';
import { molecules } from '../data/molecules';
import { createSearch } from '../data/search';
import { GuessGrid } from '../ui/GuessGrid';
import { HintPanel } from '../ui/HintPanel';
import { HowToPlayDialog } from '../ui/HowToPlayDialog';
import { ModeTabs, type Mode } from '../ui/ModeTabs';
import { SearchBox } from '../ui/SearchBox';
import { StatsDialog } from '../ui/StatsDialog';
import { WinDialog } from '../ui/WinDialog';
import { useFreeGame } from './useFreeGame';
import { useGame } from './useGame';

const search = createSearch(molecules);

type Dialog = 'win' | 'stats' | 'help' | null;

export function App({ now }: { now?: Date }) {
  const [today] = useState(() => now ?? new Date());
  const daily = useGame(today);
  const free = useFreeGame();
  const [mode, setMode] = useState<Mode>('daily');
  const game = mode === 'daily' ? daily : free;
  const [dialog, setDialog] = useState<Dialog>(daily.won ? 'win' : null);

  const searchAvailable = (query: string) => search(query, game.guessedIds);

  function onGuess(id: string) {
    if (game.guess(id)) setDialog('win');
  }

  function changeMode(next: Mode) {
    setMode(next);
    setDialog(null);
  }

  function playAgain() {
    free.newGame();
    setDialog(null);
  }

  const wonLabel = `Você acertou em ${game.guesses.length} ${game.guesses.length === 1 ? 'chute' : 'chutes'}!`;

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center gap-6 px-4 py-6">
      <header className="flex w-full items-center justify-between">
        <button
          type="button"
          onClick={() => setDialog('help')}
          aria-label="Como jogar"
          className="rounded-full border border-slate-600 px-3 py-1 text-sm hover:bg-slate-800"
        >
          ?
        </button>
        <h1 className="text-3xl font-bold tracking-tight">
          Moleculle{' '}
          <span className="text-base font-normal text-slate-400">
            {mode === 'daily' ? `#${daily.dayNumber}` : 'livre'}
          </span>
        </h1>
        <button
          type="button"
          onClick={() => setDialog('stats')}
          aria-label="Estatísticas"
          className="rounded-full border border-slate-600 px-3 py-1 text-sm hover:bg-slate-800"
        >
          ▦
        </button>
      </header>

      <ModeTabs mode={mode} onChange={changeMode} />

      {game.won ? (
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setDialog('win')}
            className="bg-correct rounded-lg px-4 py-2 font-semibold text-white"
          >
            {wonLabel}
          </button>
          {mode === 'free' && (
            <button
              type="button"
              onClick={playAgain}
              className="rounded-lg bg-sky-700 px-4 py-2 font-semibold text-white hover:bg-sky-600"
            >
              Nova molécula
            </button>
          )}
        </div>
      ) : (
        <>
          <SearchBox search={searchAvailable} onSelect={onGuess} />
          <HintPanel guessCount={game.guesses.length} secret={game.secret} />
          {mode === 'free' && (
            <button
              type="button"
              onClick={playAgain}
              className="text-sm text-slate-400 underline hover:text-white"
            >
              Desistir e sortear outra
            </button>
          )}
        </>
      )}

      <GuessGrid guesses={game.guesses} />

      <AdSlot slot={ADSENSE_SLOT_MAIN} className="mt-4" />

      <footer className="mt-auto flex flex-wrap justify-center gap-4 pt-6 text-sm text-slate-500">
        <a href="/moleculas" className="hover:text-slate-300">
          Moléculas
        </a>
        <a href="/como-jogar" className="hover:text-slate-300">
          Como jogar
        </a>
        <a href="/sobre" className="hover:text-slate-300">
          Sobre
        </a>
        <a href="/privacidade" className="hover:text-slate-300">
          Privacidade
        </a>
      </footer>

      <WinDialog
        open={dialog === 'win'}
        onClose={() => setDialog(null)}
        secret={game.secret}
        guesses={game.guesses}
        shareLabel={mode === 'daily' ? `#${daily.dayNumber}` : 'livre'}
        onShowStats={mode === 'daily' ? () => setDialog('stats') : undefined}
        onPlayAgain={mode === 'free' ? playAgain : undefined}
      />
      <StatsDialog open={dialog === 'stats'} onClose={() => setDialog(null)} stats={daily.stats} />
      <HowToPlayDialog open={dialog === 'help'} onClose={() => setDialog(null)} />
    </div>
  );
}
