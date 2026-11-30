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

Produção: https://moleculle.top (publica a cada push em `main`). O endereço antigo moleculle.vercel.app redireciona para ele.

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

## Anúncios (Google AdSense)

Os anúncios ficam desligados até existir um ID de editor. Para ativar:

1. Crie uma conta no [Google AdSense](https://adsense.google.com), cadastre o domínio do site e aguarde a aprovação.
2. Em "Anúncios > Por bloco de anúncio", crie um bloco de display responsivo e anote o ID do bloco.
3. Defina as variáveis de ambiente em `.env.production` (versionado, pois os IDs são públicos):
   - `VITE_ADSENSE_CLIENT`: seu ID de editor, no formato `ca-pub-...`.
   - `VITE_ADSENSE_SLOT_MAIN`: o ID do bloco exibido abaixo da grade.
4. Crie `public/ads.txt` com a linha que o AdSense fornece (`google.com, pub-..., DIRECT, f08c47fec0942fa0`) e mantenha o script do AdSense no `<head>` do `index.html`, que é o que o verificador do Google lê.
5. Faça um novo deploy. Com o ID de editor o script do AdSense já carrega (o que basta para os anúncios automáticos); o bloco abaixo da grade só aparece com o ID do bloco. O diálogo "Sobre" passa a avisar sobre cookies de anúncios.

Para visitantes do Brasil (LGPD) e da Europa, ative a mensagem de consentimento em AdSense > Privacidade e mensagens; o próprio Google exibe o aviso.

## Trocar para um domínio próprio

O endereço do site sai de uma variável só, `VITE_SITE_URL` em `.env.production`. Ela alimenta o texto de compartilhar, as meta tags, o `robots.txt` e o `sitemap.xml`.

1. Registre o domínio (por exemplo no Registro.br) e adicione-o em Vercel > Settings > Domains, com a versão `www` redirecionando para a principal.
2. Troque `VITE_SITE_URL` em `.env.production` e faça o deploy.
3. No AdSense, adicione o novo domínio em Sites e peça a revisão. O `ads.txt` já é servido na raiz.

## Ícones

O desenho do favicon fica em `public/favicon.svg`. Depois de alterá-lo, rode `npm run build-icons` para gerar de novo o `favicon.ico` e os PNGs usados por celulares e pelo manifest.

## Fichas das moléculas

O build gera uma página por molécula em `/moleculas/<id>` e um índice em `/moleculas`, a partir de `src/data/molecules.json`. O texto de cada ficha é montado das propriedades em `scripts/lib/molecule-pages.ts`, e todas entram no `sitemap.xml`. No modo de desenvolvimento, as mesmas páginas são servidas na hora.
