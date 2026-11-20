# Simulação de usuários do Budget App — simulação 6: Primeiro uso [especulação]

2026-11-20 · 16 personas novas · foco: a pessoa entende e lança algo sozinha nos primeiros 5 minutos? · modelo das personas: sonnet · branch `docker-local` (app igual ao commit `5b5707e`)

## Resultado: APROVADO (com viés de método forte)

Condição de parada (texto exato do pré-compromisso):

> "Se metade das personas não conseguir criar o primeiro orçamento/período e lançar um gasto sozinha, REPROVADO."

**Não disparou: 3 das 16 responderam `CONSEGUIU: não` (o limite era 8).** [especulação]

| Não conseguiu | Leitura | Onde parou |
|---|---|---|
| Severino (porteiro, 58) | devagar | criou o orçamento, mas travou em "orçamento" e "categoria" e não lançou em 3 minutos |
| Antônio (vendedor ambulante) | quase não lê | não escreve; tocou em "Salvar" sem o nome, nada aconteceu, achou que travou e guardou o celular |
| Marlene (cuidadora, 52) | devagar | "acho que salvou, mas não sei se o gasto foi lançado"; palavras difíceis e medo |

**O "sim" está inflado. Leia o resultado com esta ressalva:** o roteiro da Fase 2 descreveu todas as telas em ordem, inclusive que é preciso tocar em "Ver despesas" para lançar. Uma pessoa real não sabe isso de antemão. Mesmo com o caminho revelado, as 5 pessoas de leitura lenta que "conseguiram" disseram que chegaram "no limite da paciência" (3 a 5 minutos), "no tateio", "por teimosia". No teste real, o número de "não" provavelmente seria maior. O que a simulação mede com mais segurança é **onde** as pessoas travam, não **quantas** travam.

Outros números: usaria sim 0, talvez 14, não 2. Nota média 3,12 → 3,50.

## Pré-compromisso

Gravado antes de gerar as personas. Não alterar depois.

### Condição de parada (escolhida pelo usuário)

> "Se metade das personas não conseguir criar o primeiro orçamento/período e lançar um gasto sozinha, REPROVADO."

Definição operacional, fixada agora: na Fase 2 cada persona recebe o roteiro tela a tela (textos literais do site) e narra, passo a passo, o que tocaria, digitaria e entenderia, sem ajuda, como se tivesse 5 minutos. Ao fim responde `CONSEGUIU: sim | não` = "criou o primeiro orçamento (ou período) E lançou um gasto, sozinha, em até 5 minutos". Se 8 ou mais das 16 responderem "não", o resultado é REPROVADO.

### Espectro e lentes

Personas novas (não são as das simulações 1 a 5), com peso em baixa escolaridade e indiferentes.

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física | diarista, ensino fundamental incompleto | Pragmático |
| 2 | Pessoa física | porteiro de 58 anos que lê devagar | Indiferente |
| 3 | Pessoa física | jovem aprendiz de 18 anos, rápido no celular e impaciente | Indiferente |
| 4 | Pequeno negócio / MEI | cabeleireira com celular simples | Pragmático |
| 5 | Pessoa física | aposentada de 66 anos que usa letra grande | Cético |
| 6 | Pequeno negócio / MEI | vendedor ambulante que quase não lê, usa áudio | Indiferente |
| 7 | Pessoa física | dona de casa, beneficiária do Bolsa Família | Pragmático |
| 8 | Pessoa física | ajudante de pedreiro, só celular, memória cheia | Indiferente |
| 9 | Já usa outra ferramenta | universitário de TI que repara em usabilidade | Power user |
| 10 | Já usa outra ferramenta | assistente administrativa que usa planilha | Power user |
| 11 | Pequeno negócio / MEI | feirante | Cético |
| 12 | Pessoa física | motoboy de entrega | Pragmático |
| 13 | Quem recomenda | agente comunitária de saúde que ajuda vizinhos com o celular | Pragmático |
| 14 | Quem recomenda | professora de EJA | Cético |
| 15 | Pessoa física | cuidadora de idosos de 52 anos | Cético |
| 16 | Pessoa ligada | neto que configura o celular da avó | Power user |

Lentes: Pragmático 5, Indiferente 4, Cético 4, Power user 3.

### Método

- Fase 1 igual às anteriores. Fase 2 = roteiro de primeiro uso tela a tela (textos literais), sem lista de funções. Fase 3 = pontos fracos do primeiro uso (12 itens, conferidos no código).
- Saída da Fase 3: `NOTA`, `BLOQUEIO`, `USARIA`, `CONSEGUIU` (resposta da Fase 2).
- Limitação: simulação narrada; a persona não toca numa tela de verdade. O teste real (cronometrado) fica para o plano de validação.

## Conseguiu e nota por segmento [especulação]

| Grupo | Personas | Conseguiu | Nota F3 → R3 | O que mais pesou |
|---|---|---|---|---|
| Leitura lenta ou quase nenhuma | 8 | 5 de 8 | 2,50 → 3,25 | "orçamento", (i) mudo, medo; todas querem ajuda presencial |
| Leem bem | 8 | 8 de 8 | 3,75 → 3,75 | conseguiram em 40 s a 4 min; o que falta é motivo para voltar e dados seguros |

## Onde as pessoas travam (do mais citado ao menos) [especulação]

| Ponto | Quem citou | Conferido no código |
|---|---|---|
| A palavra **"orçamento"** (achou que era "coisa de obra", "preço de cliente", "meu nome ou o mês?") | 14 de 16 | `BudgetList.jsx`, `BudgetForm.jsx` |
| O ícone **(i)** não abre no celular | 13 | tooltip só abre com mouse |
| **"Nome do orçamento" e "Valor" sem exemplo** (o que pôr?) | 9 | campos sem placeholder |
| **"Exportar", "categoria", "Gerenciar Categorias"**, ícones sem texto | 9 | `BudgetListView.jsx` |
| **"Salvar" vazio não avisa** | 7 (derrubou o Antônio) | `handleSalvar` retorna sem mensagem |
| Onde anotar **o que entra** / parte **Negócio escondida** no menu | Cláudia, Valdemir, Antônio, Diego (4) | menu sem rótulo |
| O lançamento rápido fica **escondido dentro do orçamento** | Diego, Larissa, Rafael (3) | `BudgetDetailView.jsx` |
| Letra clara difícil de ver | Terezinha (1) | tema claro |

**O que funcionou:** o lançamento rápido ("mercado 52,30" → Lançar) foi chamado de "parece zap" e "parece o caderno do mercadinho"; o exemplo apagado no campo foi o que guiou a Josefa. Não precisar baixar nem cadastrar foi elogiado por quase todos (memória cheia, medo de golpe).

## O que faria abandonar / voltar

- **Abandonar:** perder tudo ao trocar ou derrubar o celular (Diego, citado por 10 no grupo); depender de alguém para começar; nada que chame de volta (Kauã: "não manda aviso").
- **Voltar:** alguém deixar o orçamento pronto (Antônio, Maria das Dores, Gabriel para a avó); áudio ensinando (6 pediram); lugar óbvio para o que entra (Cláudia, Valdemir).

## Dinâmica do grupo [especulação]

- **O grupo virou o tutorial que o site não tem.** Rosângela postou um passo a passo ("orçamento é o mês; bota Novembro e quanto entra; Ver despesas; mercado 52,30; Lançar"); Kauã e Eliane explicaram onde está o microfone; Cláudia mostrou o "Negócio" nos risquinhos; Gabriel sugeriu deixar o orçamento pronto e pôr atalho na tela inicial.
- **As notas subiram pela ajuda, não pelo site:** 7 subiram na R2 porque "gente como eu conseguiu" e a Rosângela ofereceu ensinar no domingo. A própria Rosângela caiu de 5 para 4: "vou ter que ensinar um por um".
- **Diego (motoboy) mudou o rumo na R3:** ao descobrir que os dados ficam só no aparelho ("a moto vive caindo"), 10 pessoas citaram o medo dele. Primeiro uso e confiança nos dados estão ligados.
- **Dúvida repetida:** "dá pra mandar um áudio ensinando?" (6). Ninguém pediu vídeo ou texto.

## Sinais adversariais

1. **Antônio (quase não lê):** não escreve; o nome do orçamento é obrigatório e digitado; o microfone só existe depois. "Sozinho não vou."
2. **Severino (porteiro):** "Pra quê orçamento? É coisa de obra." Só com a neta ou a Rosângela.
3. **Marlene (cuidadora):** não sabe se o gasto foi lançado; o site não confirmou de um jeito que ela entendesse.
4. **8 de 8 pessoas de leitura lenta pedem ajuda presencial ou áudio**, inclusive as que "conseguiram". Na prática, o primeiro uso delas depende de outra pessoa.
5. **Eliane (EJA) e Rosângela (agente de saúde)** não indicariam sem saber "quem é o dono"; Rosângela só indica "pra quem eu estiver do lado".

## Sinal de alerta de viés

- **Roteiro revelou o caminho** (principal viés; ver Resultado). Correção para próximas simulações de usabilidade: mostrar só a tela atual e perguntar "onde você toca?" antes de revelar a próxima.
- **"Usaria sim": 0%.** "Conseguiu": 81%. A taxa de sucesso alta não é simpatia com o produto; as notas continuam baixas (3,5).
- **Personas de LLM leem tudo.** Mesmo as de "leitura lenta" processaram o roteiro inteiro; o atrito de ler devagar foi narrado, não vivido.
- Rodadas simultâneas: várias pessoas responderam a mesma dúvida do Antônio (microfone) ao mesmo tempo.

## Recomendações [especulação]

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas | Onde mexer (opcional) |
|---|---|---|---|---|---|---|
| 1 | Orçamentos | Primeira tela sem "orçamento": "Quanto entra neste mês?" com o mês já preenchido ("Novembro 2026") e o lançamento rápido logo abaixo | mudar | palavra mais citada; o caminho de 4 telas cai para 1 | 14 | `BudgetList.jsx`, `BudgetForm.jsx`, `BudgetModule.jsx` |
| 2 | Orçamentos | Depois de salvar, abrir direto o orçamento criado (não voltar para a lista) | mudar | passo "Ver despesas" é invisível | 5 | `BudgetModule.jsx` (`onSave` → `setSelectedBudget`) |
| 3 | Geral | "Salvar" com campo vazio mostra a mensagem ao lado do campo ("Escreva o nome do mês") | mudar | derrubou o Antônio; 7 citações | 7 | `BudgetForm.jsx` `handleSalvar` |
| 4 | Geral | Trocar o (i) por texto visível curto sob cada campo, com exemplo ("Ex.: Novembro", "Ex.: 1.518,00") | mudar | (i) mudo no celular | 13 | `BudgetForm.jsx` |
| 5 | Geral | Menu com rótulo ("Menu") e, na primeira tela, dois cartões grandes: "Meu dinheiro de casa" e "Meu negócio / vendas" | mudar | Negócio escondido; "onde boto o que entra?" | 4 | `App.jsx` |
| 6 | Geral | Esconder "Exportar / Importar" e "Gerenciar Categorias" da primeira tela até haver dados; renomear "Exportar JSON" para "Salvar cópia" | mudar | palavras técnicas no primeiro contato | 9 | `BudgetListView.jsx` |
| 7 | Geral | Confirmação clara depois de lançar ("Anotado: mercado R$ 52,30") | adicionar | Marlene não soube se lançou | 2 | `QuickAdd.jsx` |
| 8 | Geral | Microfone também no primeiro passo (nome/valor por voz) | mudar | Antônio; quem não escreve | 2 | `QuickAdd.jsx`, `BudgetForm.jsx` |
| 9 | Geral | Link "Ver como funciona (1 min)" com áudio/vídeo curto e um modo exemplo | adicionar | 6 pediram áudio; consenso da sim. 5 por "gasto de mentira" | 6 | novo |
| 10 | Geral | Tema claro com mais contraste | mudar | Terezinha | 1 | `index.css` |

Ordem sugerida: **#1, #2, #3 e #4** juntos refazem o primeiro uso e são baratos (só `BudgetForm`/`BudgetModule`). **#5 e #6** limpam a primeira tela. **#7 e #8** atendem quem não lê. **#9** depende de gravar conteúdo.

## Comparação com o MiroFish

Não existe resultado do Budget App em `/home/luan/Documentos/Projetos/MiroFish/`. Sem comparação.

## O que só usuários reais respondem

**Perguntas abertas:**
1. Sem saber o caminho, quantas pessoas de leitura lenta acham o "Ver despesas"?
2. "Quanto entra neste mês?" é entendido por quem tem renda variável (diarista, feirante)?
3. Quem não escreve consegue começar só por voz?
4. Um áudio de 1 minuto substitui a ajuda presencial?
5. Quem consegue no primeiro dia volta no segundo?

**Plano curto de validação:**
- **Quem:** 3 pessoas de leitura lenta (uma idosa), 1 que quase não lê, 2 jovens, 1 MEI informal, 1 agente comunitário ou professor de EJA como observador.
- **Teste de usabilidade** (no celular da pessoa, sem ajuda, cronometrado, gravando a tela com permissão):
  1. Mandar o link pelo WhatsApp e dizer só: "Anota aí um gasto que você teve hoje." Medir tempo até o primeiro gasto e onde para.
  2. "Agora anota uma venda/um dinheiro que entrou." (achar o Negócio)
  3. Depois de 2 dias: "Abre de novo e anota mais um." (lembrou? achou?)
- **5 perguntas:** "O que você achou que era 'orçamento'?", "O que você esperava que acontecesse quando tocou em Salvar?", "Onde você procuraria ajuda?", "Você prefere ler, ouvir ou que alguém mostre?", "O que te faria abrir amanhã?"
