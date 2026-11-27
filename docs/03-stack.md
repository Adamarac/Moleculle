# 03 — Stack tecnológica

## Resumo

| Camada               | Escolha                                                            | Motivo                                                                                                    |
| -------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Linguagem            | **TypeScript**                                                     | Tipagem do modelo de moléculas e do feedback evita erros silenciosos; mesmo código no front e nos scripts |
| Framework UI         | **React 19**                                                       | Ecossistema amplo, componentes simples, familiaridade                                                     |
| Build                | **Vite 8**                                                         | Dev server rápido, build estático sem configuração                                                        |
| Estilo               | **Tailwind CSS 4**                                                 | Produtivo para UI de grade e cores; tema escuro fácil                                                     |
| Estado               | React (`useState`/`useReducer`) + hook próprio para `localStorage` | O jogo é pequeno; não precisa de Redux/Zustand                                                            |
| Estrutura 2D         | **SmilesDrawer** (ou RDKit.js como alternativa)                    | Desenha a molécula a partir do SMILES no navegador, sem armazenar imagens                                 |
| Validação de dados   | **Zod**                                                            | Valida o YAML de moléculas no build e gera tipos                                                          |
| Dados fonte          | YAML + script Node (`tsx`)                                         | Fácil de editar à mão e revisar em PR                                                                     |
| Testes               | **Vitest** + Testing Library                                       | Testa `compare`, `daily`, `search` sem DOM; alguns testes de componente                                   |
| Lint / formato       | ESLint + Prettier                                                  | Padrão                                                                                                    |
| Hospedagem           | **Vercel** (ou Netlify / GitHub Pages)                             | Deploy automático por push, HTTPS, CDN, custo zero                                                        |
| CI                   | GitHub Actions                                                     | Roda lint, testes e `build-data` a cada PR                                                                |
| Analytics (opcional) | Plausible ou Umami                                                 | Sem cookies, respeita privacidade                                                                         |

## Detalhes e alternativas consideradas

### Framework

- **React + Vite** foi escolhido pela simplicidade. Não precisamos de SSR nem rotas complexas.
- _Alternativas_: Svelte/SvelteKit (bundle menor, menos familiar); Next.js (sobra para um site estático sem backend); Vanilla JS (viável, mas a grade de feedback com animações e estado fica mais verbosa).

### Renderização de moléculas

- **SmilesDrawer**: leve (~150 KB), renderiza em `<canvas>` ou SVG, suficiente para estruturas 2D bonitas.
- **RDKit.js** (WASM, ~3 MB): muito mais poderoso (pode calcular massa molar, contar átomos, gerar imagens de alta qualidade). Pesado para carregar na página, mas excelente no **script de build**, onde pode substituir a consulta ao PubChem para os campos derivados.
- Decisão: SmilesDrawer no navegador; avaliar RDKit no pipeline de dados caso o PubChem se mostre instável.

### Dados

- Fonte em **YAML** (um arquivo, ou um por molécula em `data/molecules/`) porque é legível e comentável.
- Build gera **JSON** minificado consumido pelo front.
- Massa molar e fórmula vêm do **PubChem PUG REST** (`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/{cid}/property/MolecularFormula,MolecularWeight/JSON`), sem chave de API, limite de 5 req/s.

### Persistência

- `localStorage` com chave versionada. Migrações simples ao mudar o schema.
- Sem contas de usuário no MVP.

### Deploy

- Build estático em `dist/`, publicado pela Vercel ao fazer merge em `main`. Previews automáticos por PR.
- Domínio e nome a definir.

## Requisitos de ambiente

- Node.js 20 LTS ou superior
- npm (vem com o Node)
- Git

## Comandos previstos

```
npm install
npm run dev            # servidor local em http://localhost:5173
npm run build-data     # valida YAML, consulta PubChem, gera JSON
npm test
npm run lint
npm run build          # gera dist/
```
