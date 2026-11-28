# 02 — Arquitetura

## Visão geral

O MVP é uma **aplicação estática** (SPA) servida por CDN. Não há servidor de aplicação nem banco de dados: o banco de moléculas é um arquivo JSON empacotado junto com o front-end, e a molécula do dia é calculada no navegador a partir da data.

```
┌──────────────────────────────────────────────────────────┐
│ Navegador                                                │
│                                                          │
│  ┌──────────────┐   ┌───────────────┐   ┌─────────────┐  │
│  │ UI (React)   │──▶│ Motor do jogo │──▶│ localStorage│  │
│  │ busca, grade │◀──│ comparação,   │◀──│ progresso,  │  │
│  │ dicas, stats │   │ molécula/dia  │   │ estatísticas│  │
│  └──────────────┘   └───────┬───────┘   └─────────────┘  │
│                             │                            │
│                     ┌───────▼────────┐                   │
│                     │ molecules.json │ (empacotado)      │
│                     └────────────────┘                   │
└──────────────────────────────────────────────────────────┘
                     ▲
                     │ deploy estático (Vercel / Netlify / GitHub Pages)
                     │
┌────────────────────┴─────────────────────────────────────┐
│ Repositório                                              │
│  data/molecules.yaml ──▶ scripts/build-data ──▶ public/  │
│  (curadoria manual)       (valida, enriquece via PubChem)│
└──────────────────────────────────────────────────────────┘
```

Essa escolha permite custo zero de hospedagem, nenhuma preocupação com escala e deploy por simples `git push`. As limitações (sem ranking global, sem molécula do dia "segura" contra quem olha o código) são aceitáveis para o MVP e estão listadas em **Evolução**.

## Módulos do front-end

```
src/
├── app/                # roteamento e layout (Clássico, Sobre, Estatísticas)
├── game/               # motor do jogo, sem dependência de React
│   ├── types.ts        # Molecule, Guess, Feedback, Attribute
│   ├── compare.ts      # compara chute × secreta → Feedback por atributo
│   ├── daily.ts        # molécula do dia a partir da data
│   ├── hints.ts        # regras de liberação de dicas
│   └── share.ts        # gera texto compartilhável
├── data/
│   ├── molecules.json  # gerado pelo script de build
│   └── search.ts       # índice de busca (nome + sinônimos, sem acento)
├── storage/
│   └── progress.ts     # leitura/escrita em localStorage com versão de schema
├── ui/
│   ├── SearchBox.tsx
│   ├── GuessRow.tsx    # linha de feedback, com animação
│   ├── HintPanel.tsx
│   ├── WinDialog.tsx
│   └── StatsDialog.tsx
└── i18n/               # strings da interface (pt-BR primeiro)
```

Regra de dependência: `game/` e `data/search.ts` são TypeScript puro e testáveis sem DOM. `ui/` depende de `game/`, nunca o contrário.

## Modelo de dados

### Molécula (fonte, `data/molecules/*.yaml`)

```yaml
- id: cafeina
  name: Cafeína
  synonyms: [caffeine, 1, 3, 7-trimetilxantina, guaranina]
  formula: C8H10N4O2
  pubchemCid: 2519
  classification: organica # organica | inorganica
  functionalClasses: [alcaloide, amida, amina]
  state25C: solido # solido | liquido | gas
  polarity: polar # polar | apolar
  acidBase: basico # acido | basico | neutro | nao-se-aplica
  uses: [alimento, medicamento, biologico]
  description: 'Estimulante presente no café, no chá e no guaraná.'
  difficulty: 1 # 1 fácil … 3 difícil (usado para balancear o sorteio)
```

Campos derivados pelo script de build (não digitados à mão): `molarMass`, `smiles`, `atomCount` e `elements`. Massa molar e SMILES vêm do PubChem e ficam em cache em `data/pubchem-cache.json`. Isso evita erro humano e mantém a fonte enxuta.

### Feedback de um chute

```ts
type Status = 'correct' | 'partial' | 'wrong';
type Direction = 'higher' | 'lower' | null;

interface AttributeFeedback {
  attribute: AttributeKey;
  status: Status;
  direction?: Direction; // só em atributos numéricos
  value: string; // valor do chute, formatado para exibição
}

interface Guess {
  moleculeId: string;
  feedback: AttributeFeedback[];
  isCorrect: boolean;
}
```

### Progresso salvo (`localStorage`, chave `moleculle:v1`)

```ts
interface SavedState {
  schemaVersion: 1;
  games: Record<string /* yyyy-mm-dd */, { guesses: string[]; won: boolean }>;
  stats: {
    played: number;
    won: number;
    totalGuesses: number;
    best: number;
    streak: number;
    maxStreak: number;
    lastPlayed: string;
  };
}
```

## Algoritmos centrais

### Molécula do dia

1. `dayIndex = floor((hoje − DATA_INICIAL) / 1 dia)` usando o dia do calendário local do jogador.
2. Uma permutação fixa da lista de moléculas é gerada uma vez com um PRNG semeado (ex.: `mulberry32` com semente constante) e embutida no build como `order.json`. A molécula do dia é `order[dayIndex % order.length]`.
3. Usar uma permutação pré-calculada, e não um sorteio por dia, garante que **nenhuma molécula repete** antes de a lista toda ser percorrida.
4. Opcional: balancear por `difficulty`, intercalando níveis na permutação.

### Comparação

Uma função pura `compare(guess, secret): AttributeFeedback[]`, com uma regra por tipo de atributo:

- **Categórico simples**: igual → `correct`, senão `wrong`.
- **Conjunto** (elementos, classes, usos): igual → `correct`; interseção não vazia → `partial`; senão `wrong`.
- **Numérico**: igual → `correct`; dentro da tolerância → `partial` + direção; fora → `wrong` + direção.

As tolerâncias ficam em um único arquivo de configuração para facilitar ajustes.

### Busca

Normalizar nome e sinônimos (minúsculas, sem acento, sem hífen) na carga. Busca por prefixo e por substring, priorizando prefixo. Para ~300 entradas uma varredura linear é suficiente; não precisa de biblioteca.

### Compartilhamento

Gera texto como:

```
Moleculle #42  7 chutes
🟥🟨🟩🟩⬆️🟥🟩🟥🟨
🟩🟩🟨🟩⬇️🟩🟩🟩🟩
...
https://moleculle.vercel.app
```

Copiado para o clipboard com `navigator.clipboard.writeText`; fallback com `navigator.share` em mobile.

## Pipeline de dados

```
data/molecules/*.yaml (um arquivo por tema)
   │  scripts/build-data.ts
   ├─ valida schema (zod): campos obrigatórios, enums, SMILES não vazio
   ├─ consulta PubChem REST por CID: massa molar, fórmula canônica
   ├─ deriva atomCount e elements da fórmula
   ├─ detecta duplicatas de id e de sinônimo
   └─ grava src/data/molecules.json + order.json
```

O script roda localmente e em CI. O JSON gerado é versionado para que o deploy não dependa da API do PubChem estar disponível.

Imagens de estrutura: renderizadas no navegador a partir do SMILES com uma biblioteca JS (ver [03-stack.md](03-stack.md)), evitando armazenar centenas de PNGs.

## Evolução (pós-MVP)

| Necessidade                                            | Mudança                                                                                                           |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Esconder a resposta do dia de quem inspeciona o código | Pequena API (edge function) que entrega só o `id` do dia; ou criptografar `order.json` com chave derivada da data |
| Ranking global / contagem de jogadores                 | Backend leve (Supabase, Cloudflare Workers + KV) recebendo resultados anônimos                                    |
| Novos modos                                            | Cada modo é uma pasta em `game/modes/` com sua própria regra de feedback; UI reaproveita `GuessRow`               |
| Múltiplos idiomas                                      | Já previsto via `i18n/`; nomes de moléculas ganham campo `names: { pt, en }`                                      |
| Edição colaborativa do banco                           | Formulário de sugestão abrindo PR no repositório                                                                  |
