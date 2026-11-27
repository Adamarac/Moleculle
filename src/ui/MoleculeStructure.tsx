import { useEffect, useRef } from 'react';

interface Props {
  smiles: string;
  size?: number;
  blur?: boolean;
}

export function MoleculeStructure({ smiles, size = 240, blur = false }: Props) {
  const ref = useRef<SVGSVGElement>(null);

  // A biblioteca é pesada, então só baixa quando a primeira estrutura aparece.
  useEffect(() => {
    let cancelled = false;
    import('smiles-drawer').then(({ default: SmilesDrawer }) => {
      const svg = ref.current;
      if (cancelled || !svg) return;
      svg.replaceChildren();
      try {
        new SmilesDrawer.SmiDrawer({ width: size, height: size }).draw(smiles, svg, 'dark');
      } catch {
        // Sem desenho se o SMILES não for suportado; a tela continua funcionando.
      }
    });
    return () => {
      cancelled = true;
    };
  }, [smiles, size]);

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Estrutura da molécula"
      className={`mx-auto rounded-lg bg-slate-800 ${blur ? 'blur-sm' : ''}`}
    />
  );
}
