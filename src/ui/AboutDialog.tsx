import { adsEnabled } from '../ads/config';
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
        <p>Seu progresso fica salvo só no seu navegador e não é enviado a servidores.</p>
        {adsEnabled && (
          <p>
            O site exibe anúncios do Google AdSense, que pode usar cookies para personalizá-los.
            Saiba mais na{' '}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noreferrer"
              className={link}
            >
              política de anúncios do Google
            </a>
            .
          </p>
        )}
      </div>
    </Modal>
  );
}
