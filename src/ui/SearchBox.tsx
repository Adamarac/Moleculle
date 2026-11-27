import { useId, useState } from 'react';
import type { Molecule } from '../data/schema';
import { Formula } from './Formula';

interface Props {
  search: (query: string) => Molecule[];
  onSelect: (id: string) => void;
}

export function SearchBox({ search, onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listId = useId();
  const results = search(query);
  const open = query.trim().length > 0 && results.length > 0;

  function choose(molecule: Molecule) {
    onSelect(molecule.id);
    setQuery('');
    setActive(0);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[Math.min(active, results.length - 1)]);
    } else if (e.key === 'Escape') {
      setQuery('');
    }
  }

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        placeholder="Digite o nome de uma molécula…"
        aria-label="Nome da molécula"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        autoComplete="off"
        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-lg outline-none focus:border-sky-500"
      />
      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-slate-700 bg-slate-900 shadow-lg"
        >
          {results.map((m, i) => (
            <li
              key={m.id}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(m)}
              onMouseEnter={() => setActive(i)}
              className={`flex cursor-pointer items-center justify-between px-4 py-2 ${
                i === active ? 'bg-sky-700' : ''
              }`}
            >
              <span>{m.name}</span>
              <span className="text-sm text-slate-400">
                <Formula formula={m.formula} />
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
