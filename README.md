# Moleculle

Jogo web diário de adivinhar moléculas químicas, no estilo Wordle / Loldle, com tentativas ilimitadas.

A documentação completa (ideia, arquitetura, stack e plano) está em [docs/](docs/README.md).

## Rodando localmente

Requer Node.js 20 ou superior.

```
npm install
npm run dev          # http://localhost:5173
npm test
npm run lint
npm run build        # gera dist/
```

## Adicionando uma molécula

1. Escolha o arquivo certo em `data/molecules/` (inorgânicas, orgânicas, biomoléculas, fármacos).
2. Copie uma entrada existente e preencha os campos. Os valores aceitos ficam em `src/data/schema.ts`.
3. Informe o `pubchemCid` da molécula no [PubChem](https://pubchem.ncbi.nlm.nih.gov/). Massa molar e SMILES vêm de lá.
4. Rode `npm run build-data`. Ele confere a fórmula contra o PubChem, rejeita nomes repetidos e gera os JSONs.
5. Moléculas novas entram no fim da ordem de sorteio; as já publicadas não mudam de dia.

## Deploy

O site é estático e está configurado para a [Vercel](https://vercel.com) em `vercel.json`. Qualquer host de arquivos estáticos serve (Netlify, Cloudflare Pages, GitHub Pages).

Passo a passo na Vercel:

1. Suba o repositório para o GitHub.
2. Em vercel.com, importe o repositório. A Vercel detecta o Vite e usa `npm run build` com saída em `dist/`.
3. Cada push em `main` publica em produção; cada pull request ganha uma URL de preview.

Ou pela linha de comando, na pasta do projeto:

```
npx vercel          # primeiro deploy, faz login e cria o projeto
npx vercel --prod   # publica em produção
```

A CI em `.github/workflows/ci.yml` roda formatação, lint, testes, `build-data` e build a cada push e pull request, e falha se os JSONs gerados não estiverem commitados.
