import type { Molecule } from '../data/schema';
import { hintText, nextHint, unlockedHints } from '../game/hints';
import { hintLabels } from '../i18n/pt-BR';
import { MoleculeStructure } from './MoleculeStructure';

export function HintPanel({ guessCount, secret }: { guessCount: number; secret: Molecule }) {
  const unlocked = unlockedHints(guessCount);
  const next = nextHint(guessCount);

  return (
    <section aria-label="Dicas" className="w-full max-w-md space-y-2 text-sm">
      {unlocked.map((key) => (
        <div key={key} className="rounded-lg bg-slate-800 px-4 py-2">
          <span className="font-semibold text-slate-300">{hintLabels[key]}: </span>
          {key === 'structure' ? (
            <MoleculeStructure smiles={secret.smiles} size={160} blur />
          ) : (
            <span>{hintText(key, secret)}</span>
          )}
        </div>
      ))}
      {next && (
        <p className="text-center text-slate-400">
          Próxima dica ({hintLabels[next.key].toLowerCase()}) em {next.remaining}{' '}
          {next.remaining === 1 ? 'chute' : 'chutes'}.
        </p>
      )}
    </section>
  );
}
