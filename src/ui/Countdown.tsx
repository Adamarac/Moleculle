import { useEffect, useState } from 'react';
import { msUntilNextDay } from '../game/daily';

function format(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}

export function Countdown() {
  const [remaining, setRemaining] = useState(() => msUntilNextDay(new Date()));

  useEffect(() => {
    const timer = setInterval(() => {
      const ms = msUntilNextDay(new Date());
      setRemaining(ms);
      if (ms <= 1000) window.location.reload();
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="text-center text-slate-300">
      Próxima molécula em <span className="font-mono text-lg">{format(remaining)}</span>
    </p>
  );
}
