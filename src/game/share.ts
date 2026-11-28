import { SITE_URL } from './config';
import type { AttributeFeedback, Guess } from './types';

function square(feedback: AttributeFeedback): string {
  if (feedback.status === 'correct') return '🟩';
  if (feedback.direction) return feedback.direction === 'higher' ? '⬆️' : '⬇️';
  return feedback.status === 'partial' ? '🟨' : '🟥';
}

// "label" é "#42" no modo diário ou "livre" no modo livre.
export function shareText(label: string, guesses: Guess[], url = SITE_URL): string {
  const header = `Moleculle ${label}  ${guesses.length} ${guesses.length === 1 ? 'chute' : 'chutes'}`;
  const rows = guesses.map((g) => g.feedback.map(square).join(''));
  return [header, ...rows, url].join('\n');
}
