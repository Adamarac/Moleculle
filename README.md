# Moleculle

O Moleculle é um jogo diário de química no estilo Wordle, Loldle e Narutodle. Todo dia existe uma
molécula secreta, a mesma para todo mundo, e o jogador tenta descobri-la chutando outras moléculas. Cada
chute devolve uma linha de pistas: se a molécula é orgânica, que funções químicas tem, quais elementos,
quantos átomos, a massa molar, o estado físico, a polaridade, o caráter ácido-base e onde aparece no dia a
dia. Não há limite de chutes; a partida termina no acerto e a pontuação é quantos chutes foram precisos.

O projeto foi pensado como um site estático, sem servidor nem banco de dados: o banco de moléculas é
curado em YAML, conferido contra o **PubChem** no build e empacotado junto com o jogo, e o progresso fica
no navegador. O mesmo build gera uma **ficha** para cada molécula, com texto, estrutura e propriedades,
para quem quiser estudar além do jogo. Está no ar em [moleculle.top](https://moleculle.top).

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![PubChem](https://img.shields.io/badge/Dados-PubChem-0E5A8A?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-moleculle.top-000000?style=for-the-badge&logo=vercel&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

## Para que serve

Quem estuda química decora fórmulas e funções, mas raramente pratica o raciocínio de comparar
substâncias: "se é polar e líquida, mas não tem nitrogênio, o que pode ser?". Jogos de dedução diários
funcionam bem para isso, e já existem para palavras, personagens e países, mas não para moléculas.

O Moleculle leva esse formato para a química do ensino médio e da graduação. O banco privilegia moléculas
que aparecem no cotidiano e nos livros, como água, etanol, glicose, cafeína, aspirina e sal de cozinha, e
as pistas são propriedades reais. Um professor pode, por exemplo, abrir o desafio do dia no começo da aula
e deixar a turma discutir cada chute, ou usar o Modo Livre para quantas rodadas quiser.

## Funcionalidades

- **Desafio diário.** Uma molécula por dia, igual para todos, trocada à meia-noite no horário de quem
  joga. O número do dia aparece no título (Moleculle #7) e a partida fica salva ao recarregar a página.
- **Nove pistas por chute.** Verde é igual, amarelo é parcial (compartilha uma função, um elemento ou um
  uso, ou a massa molar está a até 20 g/mol) e vermelho é diferente. Em átomos e massa molar, uma seta
  diz se a secreta tem mais ou menos.
- **Chutes ilimitados e dicas progressivas.** Depois de 5 chutes aparece a fórmula embaralhada; depois de
  8, a primeira letra; de 12, a estrutura desfocada; de 16, uma frase sobre a molécula.
- **Busca tolerante.** Aceita nome popular, nome oficial, sinônimos em inglês e fórmula, sem ligar para
  acentos ("sal de cozinha", "cloreto de sodio", "sodium chloride" e "NaCl" levam ao mesmo lugar).
- **Modo Livre.** Sorteia uma molécula aleatória a cada rodada, com botão para desistir e sortear outra;
  não entra nas estatísticas do desafio diário.
- **Vitória e compartilhamento.** Estrutura desenhada no navegador, descrição, links para a ficha e para o
  PubChem, e um botão que copia o resultado em quadradinhos coloridos sem revelar a resposta.
- **Estatísticas.** Partidas, média de chutes, melhor resultado e sequência de dias, calculadas a partir
  do histórico salvo no navegador.
- **Fichas das moléculas.** Uma página por molécula em `/moleculas/<id>`, com fórmula, estrutura, tabela
  das propriedades, outros nomes, observações químicas e moléculas relacionadas, e um índice em ordem
  alfabética em `/moleculas`. As 40 mais conhecidas têm texto próprio, com onde aparecem, história,
  curiosidades e cuidados.
- **Guias de química.** Seis textos em `/guias`, um por conceito que o jogo compara (polaridade,
  caráter ácido-base, estado físico, funções químicas, massa molar e fórmulas), com exemplos e links para
  as fichas.
- **Molécula de ontem.** Abaixo do jogo diário, a resposta do dia anterior com link para a ficha.
- **Acessível e leve.** Navegação por teclado na busca, descrição de cada pista para leitores de tela,
  contraste adequado, respeito à preferência por menos animação e o desenhista de estruturas carregado só
  quando é usado.

## Telas

**Desafio diário.** Cinco chutes até agora, com a fórmula embaralhada já liberada. Cada linha compara o
chute com a molécula secreta, atributo por atributo.

![Desafio diário com cinco chutes e a primeira dica liberada](docs/screenshots/jogo.jpg)

**Vitória.** A molécula do dia com a estrutura desenhada, os links para a ficha e para o PubChem, o botão
de compartilhar e a contagem até a próxima molécula.

![Diálogo de vitória mostrando o metanol](docs/screenshots/vitoria.jpg)

**Modo Livre.** Moléculas sorteadas, com as mesmas regras e dicas, e a opção de desistir e sortear outra.

![Modo Livre com cinco chutes](docs/screenshots/livre.jpg)

**Ficha da molécula.** Fórmula, estrutura do PubChem e um texto montado a partir das propriedades, seguido
da tabela dos atributos usados no jogo e das moléculas relacionadas.

![Ficha da cafeína](docs/screenshots/ficha.jpg)

## Como funciona

O banco de moléculas mora em arquivos YAML, um por tema. O script `build-data` valida cada entrada,
consulta o PubChem pelo identificador da molécula, confere se a fórmula digitada bate com a oficial e
completa massa molar, SMILES, elementos e número de átomos. O resultado vai para `molecules.json`, junto
com a ordem em que as moléculas serão sorteadas nos dias. O build do Vite empacota o jogo em React com
esses dados e gera, do mesmo JSON e dos textos em Markdown de `content/`, as fichas, os guias, os índices e
o sitemap. A Vercel publica tudo a cada push na `main`.

```mermaid
flowchart LR
    YAML[(data/molecules/*.yaml)] --> BD[build-data]
    PC[(PubChem)] -- fórmula, massa e SMILES --> BD
    BD --> JSON[(molecules.json e order.json)]
    JSON --> VITE[Build do Vite]
    MD[(content/*.md)] --> VITE
    VITE --> JOGO[Jogo em React]
    VITE --> PAG[Fichas, guias e sitemap]
    JOGO --> LS[(localStorage do navegador)]
    JOGO --> VER[Vercel: moleculle.top]
    PAG --> VER
```

### Molécula do dia

Uma permutação fixa de todas as moléculas é sorteada uma vez, com semente conhecida, e guardada em
`order.json`. A molécula do dia é a posição correspondente aos dias passados desde 27/11/2026, contados no
calendário de quem joga. Assim nenhuma molécula se repete antes de todas aparecerem. Quando o banco ganha
moléculas novas, elas entram no fim da ordem, e os dias já publicados não mudam.

### Comparação de um chute

Cada atributo tem uma regra, todas numa função pura (`compare`) sem dependência de tela:

| Tipo de atributo | Atributos                            | Verde          | Amarelo                        | Vermelho        |
| ---------------- | ------------------------------------ | -------------- | ------------------------------ | --------------- |
| Categoria        | tipo, estado, polaridade, ácido-base | igual          | não se aplica                  | diferente       |
| Conjunto         | função, elementos, uso               | conjunto igual | algum item em comum            | nada em comum   |
| Número           | átomos, massa molar                  | igual          | massa a até 20 g/mol, com seta | longe, com seta |

### Banco de moléculas

São 196 moléculas em cinco arquivos: básicas, inorgânicas, orgânicas, biomoléculas e fármacos. Estado
físico, polaridade, caráter ácido-base, funções e usos foram classificados à mão, com critérios explicados
na página [Sobre](https://moleculle.top/sobre); as escolhas discutíveis levam uma observação no próprio
YAML e na ficha. Para adicionar uma molécula:

1. Copie uma entrada do arquivo do tema certo em `data/molecules/` e preencha os campos. Os valores
   aceitos ficam em `src/data/schema.ts`.
2. Informe o `pubchemCid` da molécula no [PubChem](https://pubchem.ncbi.nlm.nih.gov/).
3. Rode `npm run build-data`. Ele recusa o YAML se faltar campo, se um nome se repetir ou se a fórmula
   não bater com a do PubChem.

### Guias e textos das fichas

Os textos escritos à mão ficam em Markdown, fora do pacote do jogo:

- `content/guias/<slug>.md` vira `/guias/<slug>`. O cabeçalho entre `---` traz `title`, `description` (até
  160 caracteres) e `order`, a posição na lista.
- `content/moleculas/<id>.md` vira o texto da ficha `/moleculas/<id>`, no lugar do resumo automático.

O build para com erro se um link interno apontar para uma ficha ou um guia que não existe. Fichas sem
texto próprio continuam no site, mas com `noindex`, sem anúncio e fora do sitemap, para o Google só
avaliar páginas com conteúdo de verdade.

### Camadas do código

| Camada        | Responsabilidade                                                                        |
| ------------- | --------------------------------------------------------------------------------------- |
| `src/game`    | Regras puras: comparação, molécula do dia, dicas, texto de compartilhar e configuração  |
| `src/data`    | Schema das moléculas, banco gerado, ordem dos dias e busca por nome, sinônimo e fórmula |
| `src/storage` | Progresso, histórico e estatísticas no `localStorage`                                   |
| `src/app`     | Tela principal e os ganchos dos modos Diário e Livre                                    |
| `src/ui`      | Componentes: busca, grade, dicas, vitória, estatísticas, estrutura da molécula          |
| `src/ads`     | Bloco de anúncio do Google AdSense, ligado por variável de ambiente                     |
| `scripts`     | `build-data`, gerador das fichas e dos guias e `build-icons`                            |

## Tecnologias

| Tecnologia               | Uso no projeto                                                                   |
| ------------------------ | -------------------------------------------------------------------------------- |
| React 19 e TypeScript 6  | Interface do jogo                                                                |
| Vite 8                   | Servidor de desenvolvimento, build multipágina e geração das fichas e do sitemap |
| Tailwind CSS 4           | Estilo do jogo e das páginas estáticas                                           |
| SmilesDrawer             | Desenho da estrutura a partir do SMILES, no navegador                            |
| PubChem (PUG REST)       | Fórmula, massa molar, SMILES e imagens de estrutura                              |
| Zod e yaml               | Leitura e validação do banco de moléculas e do cabeçalho dos guias               |
| marked                   | Conversão dos guias e textos das fichas de Markdown para HTML                    |
| tsx                      | Execução dos scripts de dados e de ícones                                        |
| resvg-js                 | Geração do favicon e dos ícones a partir do SVG                                  |
| Vitest e Testing Library | Testes de regras, dados, componentes e fluxo do jogo                             |
| ESLint e Prettier        | Padronização do código                                                           |
| Vercel                   | Hospedagem estática, domínio e redirecionamentos                                 |
| GitHub Actions           | Formatação, lint, testes, conferência dos dados e build a cada push              |
| Google AdSense           | Anúncios abaixo da grade                                                         |

## Instalação e uso

Pré-requisito: Node.js 20 ou mais novo (o projeto fixa a versão 22 em `.nvmrc`).

```bash
git clone https://github.com/Adamarac/Moleculle.git
cd Moleculle
npm install
npm run dev
```

O jogo abre em http://localhost:5173. As fichas ficam em http://localhost:5173/moleculas e os guias em
http://localhost:5173/guias, servidos na hora pelo próprio Vite.

| Comando                 | O que faz                                                                |
| ----------------------- | ------------------------------------------------------------------------ |
| `npm run dev`           | Servidor de desenvolvimento                                              |
| `npm run build`         | Checagem de tipos e build de produção em `dist/`                         |
| `npm run preview`       | Serve o `dist/` localmente                                               |
| `npm run build-data`    | Valida o YAML, consulta o PubChem e gera `molecules.json` e `order.json` |
| `npm run build-icons`   | Gera `favicon.ico` e os PNGs a partir de `public/favicon.svg`            |
| `npm test`              | Roda os testes uma vez                                                   |
| `npm run test:coverage` | Roda os testes com relatório de cobertura                                |
| `npm run lint`          | ESLint                                                                   |
| `npm run format`        | Prettier em todo o projeto                                               |

As respostas do PubChem ficam em cache em `data/pubchem-cache.json`, então o `build-data` só vai à rede
para moléculas novas, e o build do site nunca depende do PubChem estar no ar.

A publicação é automática: cada push na `main` gera um deploy de produção na Vercel, e cada pull request
ganha uma URL de prévia. O `vercel.json` redireciona `www.moleculle.top` e `moleculle.vercel.app` para o
domínio principal.

## Configuração

Os valores públicos do site ficam em `.env.production`, que é versionado. O `.env.example` descreve cada
um.

| Chave                    | Significado                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `VITE_SITE_URL`          | Endereço do site, sem barra no fim. Usado no compartilhar, nas meta tags, no `robots.txt` e no `sitemap.xml` |
| `VITE_ADSENSE_CLIENT`    | ID de editor do AdSense (`ca-pub-...`). Vazio desliga os anúncios                                            |
| `VITE_ADSENSE_SLOT_MAIN` | ID do bloco de anúncio abaixo da grade                                                                       |

As regras do jogo ficam em `src/game/config.ts`:

| Constante         | Significado                                                              |
| ----------------- | ------------------------------------------------------------------------ |
| `ATTRIBUTES`      | Ordem das colunas da grade                                               |
| `TOLERANCE`       | Diferença máxima para o amarelo (massa molar: 20 g/mol; átomos: só seta) |
| `HINT_THRESHOLDS` | Número de chutes que libera cada dica                                    |
| `EPOCH`           | Data do Moleculle #1                                                     |

Para trocar de domínio, adicione o novo em Vercel > Settings > Domains, troque `VITE_SITE_URL` e faça o
deploy. O `ads.txt` em `public/` precisa continuar na raiz do domínio para o AdSense. O desenho do favicon
fica em `public/favicon.svg`; depois de alterá-lo, rode `npm run build-icons`.

## Testes e qualidade

```bash
npm run lint
npm test
npm run build
```

São 82 testes em 19 arquivos. Cobrem as regras do jogo (cada tipo de comparação, setas, tolerância,
virada do dia, dicas e texto de compartilhar), a busca com acentos, sinônimos e fórmulas, o schema e a
validação do banco (fórmulas com parênteses, nomes repetidos, embaralhamento com semente), a persistência
e as estatísticas, o texto e os links das fichas e dos guias, a leitura do Markdown, os componentes de busca, grade, "Como jogar" e anúncio,
e o fluxo completo de uma partida nos dois modos. O núcleo do jogo tem 100% das linhas cobertas.

O CI do GitHub Actions roda a cada push na `main` e em cada pull request: formatação, lint, testes,
`build-data` e build. Ele também falha se o `molecules.json` gerado não for igual ao que está no
repositório, para nenhum dado desatualizado chegar à produção.

## Estrutura do projeto

```text
moleculle/
  data/
    molecules/               # banco de moléculas em YAML, um arquivo por tema
    pubchem-cache.json       # respostas do PubChem já consultadas
  src/
    game/                    # comparação, molécula do dia, dicas, compartilhar, configuração
    data/                    # schema, molecules.json, order.json, busca e leitura de fórmulas
    storage/                 # progresso e estatísticas no navegador
    app/                     # tela principal e modos Diário e Livre
    ui/                      # componentes da interface
    ads/                     # bloco do AdSense
    i18n/                    # textos em português
  content/
    guias/                   # guias de química em Markdown
    moleculas/               # textos das fichas em Markdown, por id
  scripts/
    build-data.ts            # valida o YAML e gera os JSONs com o PubChem
    build-icons.ts           # favicon e ícones a partir do SVG
    lib/                     # embaralhamento, validação, PubChem, fichas e guias
  public/                    # favicon, ícones, imagem de compartilhamento, ads.txt, manifest
  docs/                      # ideia, arquitetura, stack, plano e screenshots
  index.html                 # jogo
  como-jogar.html  sobre.html  privacidade.html
  vite.config.ts             # build multipágina, fichas, guias, robots e sitemap
  vercel.json                # cache dos assets e redirecionamentos de domínio
  .github/workflows/ci.yml   # formatação, lint, testes, dados e build
```

## Documentação

- [docs/01-ideia.md](docs/01-ideia.md): conceito, regras, atributos, dicas, modos e público.
- [docs/02-arquitetura.md](docs/02-arquitetura.md): arquitetura estática, modelo de dados, algoritmos e pipeline de dados.
- [docs/03-stack.md](docs/03-stack.md): tecnologias escolhidas e alternativas consideradas.
- [docs/04-plano-implementacao.md](docs/04-plano-implementacao.md): fases do projeto, critérios de pronto e riscos.

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).

Fórmulas, massas molares e imagens de estrutura vêm do [PubChem](https://pubchem.ncbi.nlm.nih.gov/), mantido pelo NCBI, e seguem as condições de uso dele.
