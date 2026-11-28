import { getMolecule } from '../data/molecules';
import { makeGuess } from '../game/compare';
import { GuessRow } from './GuessRow';
import { Modal } from './Modal';

const example = getMolecule('agua');
const exampleSecret = getMolecule('etanol');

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
        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            <GuessRow
              guess={makeGuess(example, exampleSecret)}
              molecule={example}
              animate={false}
            />
          </div>
        </div>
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
