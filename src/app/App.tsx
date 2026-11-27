import { useState } from 'react';
import { molecules } from '../data/molecules';
import { createSearch } from '../data/search';
import { AboutDialog } from '../ui/AboutDialog';
import { GuessGrid } from '../ui/GuessGrid';
import { HintPanel } from '../ui/HintPanel';
import { HowToPlayDialog } from '../ui/HowToPlayDialog';
import { SearchBox } from '../ui/SearchBox';
import { StatsDialog } from '../ui/StatsDialog';
import { WinDialog } from '../ui/WinDialog';
import { useGame } from './useGame';

const search = createSearch(molecules);

export function App({ now }: { now?: Date }) {
  const [today] = useState(() => now ?? new Date());
  const game = useGame(today);
  const [dialog, setDialog] = useState<'win' | 'stats' | 'help' | 'about' | null>(
    game.won ? 'win' : null,
  );

  const searchAvailable = (query: string) => search(query, game.guessedIds);

  function onGuess(id: string) {
    if (game.guess(id)) setDialog('win');
  }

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
          Moleculle <span className="text-base font-normal text-slate-400">#{game.dayNumber}</span>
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

      {game.won ? (
        <button
          type="button"
          onClick={() => setDialog('win')}
          className="bg-correct rounded-lg px-4 py-2 font-semibold text-white"
        >
          Você acertou em {game.guesses.length} {game.guesses.length === 1 ? 'chute' : 'chutes'}!
        </button>
      ) : (
        <>
          <SearchBox search={searchAvailable} onSelect={onGuess} />
          <HintPanel guessCount={game.guesses.length} secret={game.secret} />
        </>
      )}

      <GuessGrid guesses={game.guesses} />

      <footer className="mt-auto pt-6 text-sm text-slate-500">
        <button type="button" onClick={() => setDialog('about')} className="hover:text-slate-300">
          Sobre
        </button>
      </footer>

      <WinDialog
        open={dialog === 'win'}
        onClose={() => setDialog(null)}
        secret={game.secret}
        guesses={game.guesses}
        dayNumber={game.dayNumber}
        onShowStats={() => setDialog('stats')}
      />
      <StatsDialog open={dialog === 'stats'} onClose={() => setDialog(null)} stats={game.stats} />
      <HowToPlayDialog open={dialog === 'help'} onClose={() => setDialog(null)} />
      <AboutDialog open={dialog === 'about'} onClose={() => setDialog(null)} />
    </div>
  );
}
