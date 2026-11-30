import { useState } from 'react';
import type { Molecule } from '../data/schema';
import { shareText } from '../game/share';
import type { Guess } from '../game/types';
import { Countdown } from './Countdown';
import { Formula } from './Formula';
import { Modal } from './Modal';
import { MoleculeStructure } from './MoleculeStructure';

interface Props {
  open: boolean;
  onClose: () => void;
  secret: Molecule;
  guesses: Guess[];
  shareLabel: string;
  onShowStats?: () => void;
  onPlayAgain?: () => void;
}

export function WinDialog({
  open,
  onClose,
  secret,
  guesses,
  shareLabel,
  onShowStats,
  onPlayAgain,
}: Props) {
  const [copied, setCopied] = useState(false);
  const count = guesses.length;

  async function share() {
    const text = shareText(shareLabel, [...guesses].reverse());
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      await navigator.share?.({ text });
    }
  }

  return (
    <Modal title="Você acertou!" open={open} onClose={onClose}>
      <div className="space-y-4 text-center">
        <p className="text-lg">
          A molécula era <strong>{secret.name}</strong> (<Formula formula={secret.formula} />) e
          você acertou em{' '}
          <strong>
            {count} {count === 1 ? 'chute' : 'chutes'}
          </strong>
          .
        </p>
        <MoleculeStructure smiles={secret.smiles} />
        <p className="text-slate-300">{secret.description}</p>
        <div className="flex justify-center gap-4 text-sm">
          <a href={`/moleculas/${secret.id}`} className="text-sky-400 underline">
            Ficha da molécula
          </a>
          <a
            href={`https://pubchem.ncbi.nlm.nih.gov/compound/${secret.pubchemCid}`}
            target="_blank"
            rel="noreferrer"
            className="text-sky-400 underline"
          >
            Ver no PubChem
          </a>
        </div>
        <div className="flex justify-center gap-2">
          <button
            type="button"
            onClick={share}
            className="bg-correct rounded-lg px-4 py-2 font-semibold text-white hover:brightness-110"
          >
            {copied ? 'Copiado!' : 'Compartilhar'}
          </button>
          {onShowStats && (
            <button
              type="button"
              onClick={onShowStats}
              className="rounded-lg bg-slate-700 px-4 py-2 font-semibold hover:bg-slate-600"
            >
              Estatísticas
            </button>
          )}
          {onPlayAgain && (
            <button
              type="button"
              onClick={onPlayAgain}
              className="rounded-lg bg-sky-700 px-4 py-2 font-semibold text-white hover:bg-sky-600"
            >
              Jogar de novo
            </button>
          )}
        </div>
        {onPlayAgain ? null : <Countdown />}
      </div>
    </Modal>
  );
}
