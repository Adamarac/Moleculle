import type { Stats } from '../storage/progress';
import { Modal } from './Modal';

function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="rounded-lg bg-slate-800 p-3">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  );
}

export function StatsDialog({
  open,
  onClose,
  stats,
}: {
  open: boolean;
  onClose: () => void;
  stats: Stats;
}) {
  const average = stats.average.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
  return (
    <Modal title="Estatísticas" open={open} onClose={onClose}>
      <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
        <Stat value={stats.played} label="Partidas" />
        <Stat value={average} label="Média de chutes" />
        <Stat value={stats.best || '–'} label="Melhor" />
        <Stat value={stats.streak} label="Sequência atual" />
      </div>
      <p className="mt-3 text-center text-sm text-slate-400">Maior sequência: {stats.maxStreak}</p>
    </Modal>
  );
}
