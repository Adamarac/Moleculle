import { fireEvent, render, screen } from '@testing-library/react';
import { createSearch } from '../data/search';
import { agua, etanol, metano } from '../test/fixtures';
import { SearchBox } from './SearchBox';

const search = createSearch([agua, etanol, metano]);

describe('SearchBox', () => {
  it('lista resultados e seleciona com o mouse', () => {
    const onSelect = vi.fn();
    render(<SearchBox search={search} onSelect={onSelect} />);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'tano' } });
    expect(screen.getAllByRole('option')).toHaveLength(2);
    fireEvent.click(screen.getByRole('option', { name: /Metano/ }));
    expect(onSelect).toHaveBeenCalledWith('metano');
    expect(screen.getByRole('combobox')).toHaveValue('');
  });

  it('navega com as setas e confirma com Enter', () => {
    const onSelect = vi.fn();
    render(<SearchBox search={search} onSelect={onSelect} />);
    const input = screen.getByRole('combobox');
    fireEvent.change(input, { target: { value: 'tano' } });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(screen.getByRole('option', { name: /Metano/ })).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledWith('metano');
  });

  it('fecha com Escape e não lista nada sem resultado', () => {
    render(<SearchBox search={search} onSelect={vi.fn()} />);
    const input = screen.getByRole('combobox');
    fireEvent.change(input, { target: { value: 'xyz' } });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'agua' } });
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(input).toHaveValue('');
  });
});
