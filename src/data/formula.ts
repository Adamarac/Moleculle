export type Composition = Record<string, number>;

const TOKEN = /([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)/g;

// Lê uma fórmula como "Ca(OH)2" e devolve a contagem de cada elemento.
export function parseFormula(formula: string): Composition {
  const stack: Composition[] = [{}];
  let consumed = 0;

  for (const match of formula.matchAll(TOKEN)) {
    const [whole, element, count, open, close, groupCount] = match;
    if (match.index !== consumed) break;
    consumed += whole.length;

    if (element) {
      const top = stack[stack.length - 1];
      top[element] = (top[element] ?? 0) + (count ? Number(count) : 1);
    } else if (open) {
      stack.push({});
    } else if (close) {
      if (stack.length === 1) throw new Error(`Fórmula inválida: ${formula}`);
      const group = stack.pop()!;
      const top = stack[stack.length - 1];
      const times = groupCount ? Number(groupCount) : 1;
      for (const [el, n] of Object.entries(group)) top[el] = (top[el] ?? 0) + n * times;
    }
  }

  if (consumed !== formula.length || stack.length !== 1 || Object.keys(stack[0]).length === 0) {
    throw new Error(`Fórmula inválida: ${formula}`);
  }
  return stack[0];
}

export function elementsOf(formula: string): string[] {
  return Object.keys(parseFormula(formula)).sort();
}

export function atomCountOf(formula: string): number {
  return Object.values(parseFormula(formula)).reduce((sum, n) => sum + n, 0);
}

export function sameComposition(a: string, b: string): boolean {
  const ca = parseFormula(a);
  const cb = parseFormula(b);
  const keys = Object.keys(ca);
  return keys.length === Object.keys(cb).length && keys.every((k) => ca[k] === cb[k]);
}
