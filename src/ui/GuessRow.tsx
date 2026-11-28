import type { Molecule } from '../data/schema';
import type { AttributeFeedback, Guess } from '../game/types';
import { attributeLabels, formatValue, statusLabels } from '../i18n/pt-BR';
import { Formula } from './Formula';

const STATUS_CLASS = {
  correct: 'bg-correct',
  partial: 'bg-partial',
  wrong: 'bg-wrong',
} as const;

function Cell({
  feedback,
  index,
  animate,
}: {
  feedback: AttributeFeedback;
  index: number;
  animate: boolean;
}) {
  const arrow = feedback.direction ? (feedback.direction === 'higher' ? '↑' : '↓') : '';
  const description = [
    attributeLabels[feedback.attribute],
    formatValue(feedback.attribute, feedback.value),
    feedback.direction ? statusLabels[feedback.direction] : statusLabels[feedback.status],
  ].join(', ');

  return (
    <div
      role="cell"
      aria-label={description}
      data-status={feedback.status}
      data-direction={feedback.direction}
      style={animate ? { animationDelay: `${index * 120}ms` } : undefined}
      className={`guess-cell ${STATUS_CLASS[feedback.status]} ${animate ? 'cell-flip' : ''} flex min-h-16 flex-col items-center justify-center rounded px-1 py-2 text-center text-xs leading-tight font-medium text-white sm:text-sm`}
    >
      {arrow && <span className="text-lg leading-none">{arrow}</span>}
      <span>{formatValue(feedback.attribute, feedback.value)}</span>
    </div>
  );
}

export function GuessRow({
  guess,
  molecule,
  animate,
}: {
  guess: Guess;
  molecule: Molecule;
  animate: boolean;
}) {
  return (
    <div role="row" className="grid-cols-guess grid gap-1">
      <div
        role="cell"
        className="guess-cell flex min-h-16 flex-col items-center justify-center rounded bg-slate-800 px-1 py-2 text-center text-xs font-semibold sm:text-sm"
      >
        <span>{molecule.name}</span>
        <span className="font-normal text-slate-400">
          <Formula formula={molecule.formula} />
        </span>
      </div>
      {guess.feedback.map((f, i) => (
        <Cell key={f.attribute} feedback={f} index={i} animate={animate} />
      ))}
    </div>
  );
}
