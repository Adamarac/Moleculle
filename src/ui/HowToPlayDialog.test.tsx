import { render, screen } from '@testing-library/react';
import { HowToPlayDialog } from './HowToPlayDialog';

describe('HowToPlayDialog', () => {
  it('mostra o exemplo em grade compacta, sem tabela larga', () => {
    const { container } = render(<HowToPlayDialog open onClose={() => {}} />);
    expect(screen.getByRole('dialog', { name: 'Como jogar' })).toBeInTheDocument();
    expect(container.querySelectorAll('[data-status]')).toHaveLength(9);
    expect(container.querySelector('[class*="min-w-"]')).toBeNull();
  });
});
