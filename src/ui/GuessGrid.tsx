import { getMolecule } from '../data/molecules';
import { ATTRIBUTES } from '../game/config';
import type { Guess } from '../game/types';
import { attributeHelp, attributeLabels } from '../i18n/pt-BR';
import { GuessRow } from './GuessRow';

export function GuessGrid({ guesses }: { guesses: Guess[] }) {
  if (guesses.length === 0) return null;

  return (
    <div className="w-full overflow-x-auto">
      <div role="table" aria-label="Tentativas" className="min-w-[860px] space-y-1">
        <div role="row" className="grid-cols-guess grid gap-1">
          <div role="columnheader" className="px-1 py-2 text-center text-xs font-bold uppercase">
            Molécula
          </div>
          {ATTRIBUTES.map((a) => (
            <div
              key={a}
              role="columnheader"
              title={attributeHelp[a]}
              className="cursor-help border-b-2 border-slate-600 px-1 py-2 text-center text-xs font-bold uppercase"
            >
              {attributeLabels[a]}
            </div>
          ))}
        </div>
        {guesses.map((g, i) => (
          <GuessRow
            key={g.moleculeId}
            guess={g}
            molecule={getMolecule(g.moleculeId)}
            animate={i === 0}
          />
        ))}
      </div>
    </div>
  );
}
