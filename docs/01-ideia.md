# 01 — Ideia do jogo

## Resumo

**Moleculle** (nome provisório) é um jogo web diário no estilo _Wordle / Loldle / Narutodle_. Todo dia existe uma **molécula secreta**. O jogador digita o nome de uma molécula, o jogo compara os atributos dela com os da molécula secreta e devolve um feedback colorido por atributo. O jogador repete até acertar.

- **Tentativas ilimitadas**: não existe derrota. O jogo termina quando o jogador acerta.
- **Pontuação**: número de chutes até acertar. Quanto menos, melhor.
- **Uma molécula por dia**: a mesma para todos os jogadores, trocada à meia-noite no calendário local do jogador (como no Wordle).
- **Sem cadastro**: progresso e estatísticas ficam no navegador (`localStorage`).

## Público-alvo

1. Estudantes de ensino médio e graduação em Química (revisão lúdica de nomenclatura, funções e propriedades).
2. Professores, como atividade de aquecimento em aula.
3. Curiosos por ciência que já jogam outros "dles".

A dificuldade precisa ser calibrada para o primeiro grupo: moléculas conhecidas, nomes usuais (não só IUPAC), e atributos que o aluno consiga raciocinar.

## Modos de jogo

### Modo Clássico (MVP)

O jogador chuta uma molécula e recebe uma linha com um quadradinho por atributo:

| Atributo                      | Tipo                                                                                       | Feedback                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| Classificação                 | categórico (orgânica / inorgânica)                                                         | verde = igual, vermelho = diferente                                       |
| Função / classe química       | categórico multivalor (álcool, ácido carboxílico, sal, óxido, aminoácido…)                 | verde = igual, amarelo = compartilha ao menos uma, vermelho = nenhuma     |
| Elementos presentes           | conjunto (C, H, O, N, Cl…)                                                                 | verde = conjunto igual, amarelo = interseção parcial, vermelho = disjunto |
| Nº total de átomos            | numérico                                                                                   | verde = igual, seta ↑ ou ↓ indicando se a secreta tem mais ou menos       |
| Massa molar (g/mol)           | numérico                                                                                   | verde = igual, amarelo = diferença ≤ 20 g/mol, seta ↑ / ↓                 |
| Estado físico a 25 °C e 1 atm | categórico (sólido / líquido / gás)                                                        | verde / vermelho                                                          |
| Polaridade                    | categórico (polar / apolar)                                                                | verde / vermelho                                                          |
| Caráter ácido-base em água    | categórico (ácido / básico / neutro / não se aplica)                                       | verde / vermelho                                                          |
| Área de uso                   | categórico multivalor (medicamento, alimento, combustível, limpeza, indústria, biológico…) | verde / amarelo / vermelho                                                |

Setas: ↑ significa "a molécula secreta tem um valor **maior** que o seu chute".

### Dicas progressivas

Como não há limite de chutes, a dificuldade vem dos atributos. Para evitar frustração, dicas são liberadas conforme o jogador tenta:

| Após N chutes | Dica liberada                                                            |
| ------------- | ------------------------------------------------------------------------ |
| 5             | Fórmula molecular com elementos embaralhados (ex.: "tem 6 C, 12 H, 6 O") |
| 8             | Primeira letra do nome                                                   |
| 12            | Imagem da estrutura, desfocada                                           |
| 16            | Frase descritiva ("é o açúcar do sangue")                                |

### Modo Livre (feito)

Alternativa ao diário para quem quer jogar várias vezes: sorteia uma molécula aleatória do banco (nunca a mesma da rodada anterior), com as mesmas regras e dicas. Tem botão para desistir e sortear outra, e "Jogar de novo" na vitória. O progresso da rodada fica salvo no navegador, separado do modo diário, e não entra nas estatísticas.

### Modos futuros (pós-MVP)

- **Estrutura**: a imagem da estrutura 2D começa totalmente desfocada ou pixelada e vai ficando nítida a cada chute errado.
- **Fórmula**: só a fórmula molecular é exibida (ex.: C₈H₁₀N₄O₂); o jogador deve nomear a molécula.
- **Descrição**: uma frase de uso ou curiosidade, nova a cada chute.
- **Emoji**: a molécula descrita por emojis (☕ ⚡ → cafeína).

## Fluxo de uma partida

1. Jogador abre o site. Vê o número do dia (ex.: "Moleculle #42") e um campo de busca.
2. Digita parte do nome. Um _autocomplete_ lista moléculas do banco (nome popular e sinônimos; ex.: "ácido acético" e "etanoico").
3. Seleciona uma. A linha de feedback aparece no topo da lista de tentativas, com animação de virar os quadradinhos.
4. Repete. Quando acertar, aparece a tela de vitória: nome, estrutura, curiosidade, número de chutes, e botão **Compartilhar** que copia um texto com quadradinhos coloridos sem revelar a resposta.
5. Estatísticas: partidas jogadas, média de chutes, melhor resultado, sequência (_streak_) de dias.
6. Contador para a próxima molécula.

## Banco de moléculas

Começar com **~150 moléculas** bem conhecidas, crescendo para 300+. Critérios:

- Ter nome popular reconhecível (água, etanol, glicose, cafeína, aspirina, sal de cozinha / cloreto de sódio, amônia, metano, ozônio, DNA não entra por não ser molécula definida).
- Misturar orgânicas e inorgânicas, pequenas e grandes, gases/líquidos/sólidos.
- Cada entrada precisa de: nome principal, sinônimos, fórmula, SMILES (para desenhar a estrutura), e todos os atributos do Modo Clássico, mais uma frase descritiva e um link de referência (PubChem).

Fontes dos dados: PubChem (massa molar, fórmula, SMILES), Wikipedia (uso, estado físico), curadoria manual para classificação e caráter ácido-base. Ver detalhes em [02-arquitetura.md](02-arquitetura.md).

## Decisões já tomadas

- Chutes ilimitados.
- Jogo em português do Brasil; interface e nomes das moléculas em pt-BR, com sinônimos em inglês aceitos na busca.
- Sem backend no MVP: tudo roda no navegador, molécula do dia é derivada da data de forma determinística.

## Perguntas abertas

- Nome definitivo do jogo e domínio próprio (https://moleculle.top, na HostGator, apontando para a Vercel).
- ~~Fuso horário da troca diária~~ Decidido: meia-noite local do jogador.
- Se a massa molar deve ser comparada com tolerância (amarelo) ou só com setas.
- Quantas dicas e em quais limiares (os valores acima são ponto de partida).
