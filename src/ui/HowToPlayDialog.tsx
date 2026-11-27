import { Modal } from './Modal';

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
        <p>Os chutes são ilimitados. Dicas aparecem conforme você tenta. Boa sorte!</p>
      </div>
    </Modal>
  );
}
