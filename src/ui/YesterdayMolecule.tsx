import { getMolecule, order } from '../data/molecules';
import { dailyMoleculeId, dayIndex } from '../game/daily';
import { Formula } from './Formula';

// Resposta do dia anterior, com link para a ficha; não entrega a de hoje.
export function YesterdayMolecule({ today }: { today: Date }) {
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  if (dayIndex(yesterday) < 0) return null;
  const molecule = getMolecule(dailyMoleculeId(order, yesterday));
  return (
    <p className="text-sm text-slate-400">
      Molécula de ontem:{' '}
      <a href={`/moleculas/${molecule.id}`} className="text-sky-400 hover:underline">
        {molecule.name}
      </a>{' '}
      (<Formula formula={molecule.formula} />)
    </p>
  );
}
