import { render, screen } from '@testing-library/react';
import { makeGuess } from '../game/compare';
import { agua, etanol } from '../test/fixtures';
import { GuessRow } from './GuessRow';

describe('GuessRow', () => {
  it('mostra o nome, as cores e as setas de cada atributo', () => {
    render(<GuessRow guess={makeGuess(agua, etanol)} molecule={agua} animate />);
    const cells = screen.getAllByRole('cell');
    expect(cells[0]).toHaveTextContent('Água');
    expect(cells[1]).toHaveAttribute('data-status', 'wrong');
    expect(cells[3]).toHaveAttribute('data-status', 'partial');
    expect(cells[4]).toHaveAttribute('data-direction', 'higher');
    expect(cells[4]).toHaveTextContent('↑');
    expect(cells[5]).toHaveTextContent('18');
  });

  it('descreve cada célula para leitores de tela', () => {
    render(<GuessRow guess={makeGuess(agua, agua)} molecule={agua} animate={false} />);
    expect(screen.getByRole('cell', { name: 'Polaridade, Polar, certo' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Elementos, H, O, certo' })).toBeInTheDocument();
  });
});
