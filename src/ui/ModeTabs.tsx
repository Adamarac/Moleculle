export type Mode = 'daily' | 'free';

const MODES: { key: Mode; label: string; help: string }[] = [
  { key: 'daily', label: 'Diário', help: 'Uma molécula por dia, igual para todos' },
  { key: 'free', label: 'Livre', help: 'Moléculas aleatórias, quantas vezes quiser' },
];

export function ModeTabs({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
  return (
    <div role="tablist" aria-label="Modo de jogo" className="flex rounded-lg bg-slate-800 p-1">
      {MODES.map((m) => (
        <button
          key={m.key}
          type="button"
          role="tab"
          aria-selected={mode === m.key}
          title={m.help}
          onClick={() => onChange(m.key)}
          className={`rounded-md px-4 py-1 text-sm font-semibold ${
            mode === m.key ? 'bg-sky-700 text-white' : 'text-slate-300 hover:text-white'
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
