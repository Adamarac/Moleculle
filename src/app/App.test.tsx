import { fireEvent, render, screen, within } from '@testing-library/react';
import { getMolecule, order } from '../data/molecules';
import { dailyMoleculeId } from '../game/daily';
import { App } from './App';

vi.mock('smiles-drawer', () => ({
  default: {
    SmiDrawer: class {
      draw() {}
    },
  },
}));

const now = new Date(2026, 10, 27, 12);
const secret = getMolecule(dailyMoleculeId(order, now));
const other = secret.id === 'agua' ? getMolecule('etanol') : getMolecule('agua');

function type(text: string) {
  fireEvent.change(screen.getByRole('combobox'), { target: { value: text } });
}

describe('App', () => {
  beforeEach(() => localStorage.clear());

  it('mostra o título e o número do dia', () => {
    render(<App now={now} />);
    expect(screen.getByRole('heading', { name: /Moleculle/ })).toHaveTextContent('#1');
  });

  it('registra um chute errado e mostra a linha de feedback', () => {
    render(<App now={now} />);
    type(other.name);
    fireEvent.click(screen.getByRole('option', { name: new RegExp(other.name) }));

    const table = screen.getByRole('table', { name: 'Tentativas' });
    expect(within(table).getAllByRole('row')).toHaveLength(2);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('abre o diálogo de vitória ao acertar e guarda o progresso', () => {
    const { unmount } = render(<App now={now} />);
    type(secret.name);
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });

    expect(screen.getByRole('dialog', { name: 'Você acertou!' })).toBeInTheDocument();
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();

    unmount();
    render(<App now={now} />);
    expect(screen.getByRole('button', { name: /Você acertou em 1 chute/ })).toBeInTheDocument();
  });

  it('não oferece molécula já chutada', () => {
    render(<App now={now} />);
    type(other.name);
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' });
    type(other.name);
    expect(screen.queryByRole('option', { name: new RegExp(other.name) })).not.toBeInTheDocument();
  });
});
