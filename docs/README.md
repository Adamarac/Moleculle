# Documentação — Moleculle (nome provisório)

Jogo web diário de adivinhar moléculas químicas, no estilo Wordle / Loldle / Narutodle, com tentativas ilimitadas.

| Documento                                              | Conteúdo                                                                                                                     |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| [01-ideia.md](01-ideia.md)                             | Conceito, regras, atributos comparados, dicas, modos, público-alvo, perguntas abertas                                        |
| [02-arquitetura.md](02-arquitetura.md)                 | Arquitetura estática, módulos, modelo de dados, algoritmos (molécula do dia, comparação, busca), pipeline de dados, evolução |
| [03-stack.md](03-stack.md)                             | Tecnologias escolhidas, alternativas consideradas, comandos                                                                  |
| [04-plano-implementacao.md](04-plano-implementacao.md) | Fases 0 a 6 com checklists, critérios de pronto, riscos                                                                      |

## Decisões-chave

- Tentativas **ilimitadas**; pontuação é o número de chutes.
- Uma molécula por dia, igual para todos, derivada da data de forma determinística.
- MVP **sem backend**: React + Vite + TypeScript, dados em JSON empacotado, progresso em `localStorage`.
- Interface em português do Brasil.
