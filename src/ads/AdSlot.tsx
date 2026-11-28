import { useEffect } from 'react';
import { ADSENSE_CLIENT, adsEnabled } from './config';

const SCRIPT_ID = 'adsbygoogle-js';

// O index.html já traz o script com este id; aqui é só garantia para outros ambientes.
function loadScript() {
  if (document.getElementById(SCRIPT_ID)) return;
  const script = document.createElement('script');
  script.id = SCRIPT_ID;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  document.head.appendChild(script);
}

export function AdSlot({ slot, className = '' }: { slot: string; className?: string }) {
  const active = adsEnabled && slot !== '';

  // O script entra sempre que há editor, para os anúncios automáticos funcionarem sem bloco.
  useEffect(() => {
    if (adsEnabled) loadScript();
    if (!active) return;
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      // Bloqueador de anúncios ou script ainda não carregado; segue sem anúncio.
    }
  }, [active, slot]);

  if (!active) return null;

  return (
    <div className={`w-full max-w-3xl ${className}`} aria-label="Anúncio">
      <ins
        className="adsbygoogle block"
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
