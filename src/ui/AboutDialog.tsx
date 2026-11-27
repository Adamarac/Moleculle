import { molecules } from '../data/molecules';
import { Modal } from './Modal';

const link = 'text-sky-400 underline';

export function AboutDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal title="Sobre" open={open} onClose={onClose}>
      <div className="space-y-3 text-sm text-slate-200">
        <p>
          Moleculle é um jogo diário de adivinhar moléculas, inspirado em Wordle, Loldle e outros
          jogos do gênero. Feito para quem estuda ou ensina química.
        </p>
        <p>
          O banco tem {molecules.length} moléculas. Massa molar, fórmula e estrutura vêm do{' '}
          <a
            href="https://pubchem.ncbi.nlm.nih.gov/"
            target="_blank"
            rel="noreferrer"
            className={link}
          >
            PubChem
          </a>
          . Estado físico, polaridade, caráter ácido-base e usos foram classificados à mão e podem
          ter simplificações.
        </p>
        <p>
          As estruturas são desenhadas com{' '}
          <a
            href="https://github.com/reymond-group/smilesDrawer"
            target="_blank"
            rel="noreferrer"
            className={link}
          >
            SmilesDrawer
          </a>
          .
        </p>
        <p>Seu progresso fica salvo só no seu navegador. Nenhum dado é enviado a servidores.</p>
      </div>
    </Modal>
  );
}
