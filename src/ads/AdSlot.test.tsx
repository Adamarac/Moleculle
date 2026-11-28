import { render } from '@testing-library/react';

describe('AdSlot', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
    document.getElementById('adsbygoogle-js')?.remove();
  });

  it('não renderiza nada sem ID de editor', async () => {
    vi.stubEnv('VITE_ADSENSE_CLIENT', '');
    const { AdSlot } = await import('./AdSlot');
    const { container } = render(<AdSlot slot="123" />);
    expect(container).toBeEmptyDOMElement();
    expect(document.getElementById('adsbygoogle-js')).toBeNull();
  });

  it('com editor mas sem bloco, só injeta o script', async () => {
    vi.stubEnv('VITE_ADSENSE_CLIENT', 'ca-pub-1234567890');
    const { AdSlot } = await import('./AdSlot');
    const { container } = render(<AdSlot slot="" />);
    expect(container).toBeEmptyDOMElement();
    expect(document.getElementById('adsbygoogle-js')).not.toBeNull();
  });

  it('renderiza o bloco e injeta o script com ID válido', async () => {
    vi.stubEnv('VITE_ADSENSE_CLIENT', 'ca-pub-1234567890');
    const { AdSlot } = await import('./AdSlot');
    const { container } = render(<AdSlot slot="123" />);
    const ins = container.querySelector('ins.adsbygoogle');
    expect(ins).toHaveAttribute('data-ad-client', 'ca-pub-1234567890');
    expect(ins).toHaveAttribute('data-ad-slot', '123');
    expect(document.getElementById('adsbygoogle-js')).toHaveAttribute(
      'src',
      expect.stringContaining('client=ca-pub-1234567890'),
    );
  });
});
