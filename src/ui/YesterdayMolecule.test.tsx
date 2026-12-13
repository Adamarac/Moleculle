import { render, screen } from '@testing-library/react';
import { getMolecule, order } from '../data/molecules';
import { dailyMoleculeId } from '../game/daily';
import { YesterdayMolecule } from './YesterdayMolecule';

describe('YesterdayMolecule', () => {
  it('mostra a molécula do dia anterior com link para a ficha', () => {
    const yesterday = getMolecule(dailyMoleculeId(order, new Date(2026, 11, 2)));
    render(<YesterdayMolecule today={new Date(2026, 11, 3, 10)} />);
    expect(screen.getByRole('link', { name: yesterday.name })).toHaveAttribute(
      'href',
      `/moleculas/${yesterday.id}`,
    );
  });

  it('não mostra nada no primeiro dia do jogo', () => {
    const { container } = render(<YesterdayMolecule today={new Date(2026, 10, 27, 10)} />);
    expect(container).toBeEmptyDOMElement();
  });
});
