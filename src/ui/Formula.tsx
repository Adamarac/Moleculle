// Mostra "C6H12O6" com os números em subscrito.
export function Formula({ formula }: { formula: string }) {
  const parts = formula.match(/\d+|\D+/g) ?? [];
  return (
    <span>{parts.map((part, i) => (/^\d/.test(part) ? <sub key={i}>{part}</sub> : part))}</span>
  );
}
