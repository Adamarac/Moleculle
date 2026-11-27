import { useEffect, useRef } from 'react';
import SmilesDrawer from 'smiles-drawer';

interface Props {
  smiles: string;
  size?: number;
  blur?: boolean;
}

export function MoleculeStructure({ smiles, size = 240, blur = false }: Props) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    svg.replaceChildren();
    try {
      new SmilesDrawer.SmiDrawer({ width: size, height: size }).draw(smiles, svg, 'dark');
    } catch {
      // Sem desenho se o SMILES não for suportado; a tela continua funcionando.
    }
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
