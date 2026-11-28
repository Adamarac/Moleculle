import { getMolecule } from '../data/molecules';
import { makeGuess } from '../game/compare';
import { attributeLabels, formatValue } from '../i18n/pt-BR';
import { Formula } from './Formula';
import { Modal } from './Modal';

const STATUS_CLASS = {
  correct: 'bg-correct',
  partial: 'bg-partial',
  wrong: 'bg-wrong',
} as const;

const example = getMolecule('agua');
const exampleSecret = getMolecule('etanol');
const exampleFeedback = makeGuess(example, exampleSecret).feedback;

// Versão em três colunas da linha de feedback, para caber no diálogo sem rolar.
function ExampleGrid() {
  return (
    <div className="rounded-lg bg-slate-800 p-2">
      <p className="mb-2 text-center font-semibold">
        {example.name} (<Formula formula={example.formula} />)
      </p>
      <div className="grid grid-cols-3 gap-1">
        {exampleFeedback.map((f) => (
          <div
            key={f.attribute}
            data-status={f.status}
            className={`${STATUS_CLASS[f.status]} rounded px-1 py-1.5 text-center text-xs leading-tight text-white`}
          >
            <div className="text-[10px] uppercase opacity-80">{attributeLabels[f.attribute]}</div>
            <div className="font-semibold">
              {f.direction ? (f.direction === 'higher' ? '↑ ' : '↓ ') : ''}
              {formatValue(f.attribute, f.value)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HowToPlayDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal title="Como jogar" open={open} onClose={onClose}>
      <div className="space-y-3 text-sm text-slate-200">
        <p>Todo dia há uma molécula secreta. Digite o nome de uma molécula para chutar.</p>
        <p>
          Cada chute mostra como a sua molécula se compara com a secreta, atributo por atributo:
        </p>
        <ul className="space-y-1">
          <li>
            <span className="bg-correct inline-block size-4 rounded align-middle" /> igual à secreta
          </li>
          <li>
            <span className="bg-partial inline-block size-4 rounded align-middle" /> parecido:
            compartilha algo, ou a massa molar está perto
          </li>
          <li>
            <span className="bg-wrong inline-block size-4 rounded align-middle" /> diferente
          </li>
          <li>
            <span className="inline-block w-4 text-center align-middle">↑↓</span> a secreta tem um
            valor maior ou menor que o seu chute
          </li>
        </ul>
        <p>
          Exemplo: se a secreta fosse <strong>{exampleSecret.name}</strong> e você chutasse{' '}
          <strong>{example.name}</strong>:
        </p>
        <ExampleGrid />
        <p>
          Os dois são polares, líquidos e neutros. A secreta é orgânica, tem mais átomos e massa
          maior, e compartilha H e O com a água.
        </p>
        <p>
          Os chutes são ilimitados. Dicas aparecem conforme você tenta. Boa sorte!{' '}
          <a href="/como-jogar" className="text-sky-400 underline">
            Regras completas
          </a>
        </p>
      </div>
    </Modal>
  );
}
