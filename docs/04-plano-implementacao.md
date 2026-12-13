# 04 — Plano de implementação

Fases curtas, cada uma terminando com algo jogável ou verificável. Estimativas assumem uma pessoa trabalhando em tempo parcial.

## Fase 0 — Fundação (1–2 dias)

- [x] Criar repositório Git, `.gitignore`, README.
- [x] Inicializar projeto Vite + React + TypeScript.
- [x] Configurar Tailwind, ESLint, Prettier, Vitest.
- [x] Criar estrutura de pastas descrita em [02-arquitetura.md](02-arquitetura.md).
- [x] Deploy inicial na Vercel: https://moleculle.vercel.app

**Pronto quando**: `npm run dev`, `npm test` e `npm run build` rodam sem erro e o site está acessível em uma URL.

## Fase 1 — Banco de dados inicial (2–3 dias)

- [x] Definir schema Zod da molécula.
- [x] Escrever `scripts/build-data.ts`: ler YAML, validar, consultar PubChem, derivar campos, gravar JSON.
- [x] Curar as primeiras **40 moléculas** (42 feitas) (as mais conhecidas: água, oxigênio, CO₂, metano, etanol, glicose, sacarose, cafeína, aspirina, cloreto de sódio, amônia, ácido acético, benzeno, etc.).
- [x] Gerar `order.json` com permutação semeada.
- [x] Testes do script: duplicatas, enums inválidos, fórmula inconsistente.

**Pronto quando**: `npm run build-data` gera `molecules.json` válido com 40 entradas.

## Fase 2 — Motor do jogo (2 dias)

- [x] `types.ts`, `compare.ts` com todas as regras de atributo.
- [x] `daily.ts`: índice do dia e molécula do dia.
- [x] `hints.ts`: limiares de dicas.
- [x] `search.ts`: normalização e busca por nome/sinônimo.
- [x] `share.ts`: texto de compartilhamento.
- [x] Testes unitários cobrindo cada regra de comparação e casos de borda (massa igual, conjuntos disjuntos, mudança de dia).

**Pronto quando**: cobertura de testes do `game/` acima de 90% e todas as regras documentadas batem com [01-ideia.md](01-ideia.md).

## Fase 3 — Interface do Modo Clássico (3–4 dias)

- [x] Layout base com cabeçalho e número do dia (só tema escuro por enquanto).
- [x] `SearchBox` com autocomplete, navegação por teclado e exclusão de moléculas já chutadas.
- [x] `GuessRow` com um quadradinho por atributo, cores, setas e animação de flip.
- [x] Cabeçalho da grade explicando cada coluna (tooltip).
- [x] `HintPanel` liberando dicas conforme o número de chutes.
- [x] `WinDialog` com estrutura desenhada (SmilesDrawer), descrição, link PubChem e botão compartilhar.
- [x] Persistência em `localStorage`: recarregar a página mantém a partida do dia.
- [x] `StatsDialog` e contador para a próxima molécula.
- [x] Responsivo para celular (grade com scroll horizontal ou colunas compactas).

**Pronto quando**: uma partida completa pode ser jogada em desktop e celular, e o resultado pode ser compartilhado.

## Fase 4 — Conteúdo e polimento (contínuo, 1ª rodada 3 dias)

- [x] Expandir banco para **150 moléculas** (196 feitas; revisão química feita em 27/11/2026).
- [x] Página "Como jogar" com exemplo ilustrado (diálogo + página /como-jogar).
- [x] Páginas "Sobre" e "Política de privacidade" (/sobre, /privacidade), com robots.txt e sitemap.
- [x] Fichas das 196 moléculas em /moleculas, geradas no build, para dar conteúdo indexável ao site.
- [x] Seis guias de química em /guias e texto próprio nas 40 fichas mais conhecidas (resposta ao "conteúdo de baixo valor" do AdSense); as demais fichas ficam com noindex e sem anúncio até ganharem texto.
- [x] Home com explicação do jogo, links para os guias e a molécula de ontem.
- [ ] Escrever texto próprio para as outras 156 fichas, aos poucos.
- [x] Acessibilidade: contraste, leitura de tela nos quadradinhos (texto alternativo "maior", "menor", "parcial"), foco visível.
- [x] Meta tags Open Graph para o link compartilhado, com imagem em `public/og.png`.
- [ ] Analytics sem cookies (opcional).
- [ ] Testar com 3–5 pessoas do público-alvo e ajustar tolerâncias e limiares de dica.

**Pronto quando**: lançamento público (soft launch) com divulgação para turmas/grupos de química.

## Fase 5 — Modos adicionais (pós-lançamento)

- [x] **Modo Livre**: molécula aleatória, quantas vezes quiser, progresso separado do diário.

Ordem sugerida pelo custo-benefício:

1. **Modo Estrutura** (imagem desfocada que vai clareando) — reaproveita SmilesDrawer e a busca; só muda o feedback.
2. **Modo Fórmula**.
3. **Modo Descrição** (precisa de 3–5 frases por molécula no banco).
4. **Modo Emoji** (curadoria manual pesada).

Cada modo tem sua própria molécula do dia (permutações com sementes diferentes) e suas próprias estatísticas.

## Fase 6 — Backend leve (quando houver demanda)

- Edge function que entrega apenas o `id` do dia, escondendo a resposta do código do cliente.
- Contador anônimo de partidas e distribuição de chutes ("você acertou em menos chutes que 70% dos jogadores").
- Avaliar Cloudflare Workers + KV ou Supabase.

## Riscos e mitigação

| Risco                                                                                  | Mitigação                                                                                                               |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Dados químicos errados (polaridade, caráter ácido-base são debatíveis em alguns casos) | Revisão por alguém com formação em Química; campo `notes` no YAML justificando a escolha; link PubChem em cada molécula |
| Jogo fácil demais ou difícil demais                                                    | Limiares e tolerâncias centralizados em config; testes com usuários na Fase 4                                           |
| PubChem indisponível no build                                                          | JSON gerado é versionado; o build do site não depende da API                                                            |
| Resposta visível no código-fonte                                                       | Aceito no MVP; Fase 6 resolve                                                                                           |
| Nomes ambíguos (ex.: "açúcar")                                                         | Sinônimos explícitos; autocomplete sempre mostra o nome principal e a fórmula                                           |

## Próximo passo imediato

Executar a **Fase 0** e, em paralelo, começar a lista das 40 moléculas da Fase 1 em uma planilha ou direto no YAML.
