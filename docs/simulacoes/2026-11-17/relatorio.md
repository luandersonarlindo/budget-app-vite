# Simulação de usuários do Budget App [especulação]

2026-11-17 · 16 personas · foco: app inteiro · modelo das personas: sonnet · branch `docker-local`

## Resultado: REPROVADO

Condição de parada (texto exato do pré-compromisso):

> "Se o mesmo bloqueio aparecer em 5 ou mais personas, REPROVADO."

**Disparou duas vezes, já na Fase 3, antes das rodadas de grupo.** [especulação]

| Bloqueio | Personas que deram como motivo para não usar/abandonar | Qtd |
|---|---|---|
| Tudo digitado à mão, nada importa do banco, Uber, maquininha ou planilha | 03 Edvaldo, 08 Kelly, 11 Gilvan, 12 Camila, 13 Bruno (+ 05 Damião e 09 José Cícero: "digitar cansado") | 5 (7) |
| Dados presos a um aparelho, medo de perder tudo | 01 Ítalo, 02 Josilene, 04 Rosângela, 08 Kelly, 14 Sérgio, 15 Jéssica | 6 |

Na rodada de grupo, um terceiro bloqueio também passou de 5: **"não se sabe quem fez o site"** (Maria do Carmo, Rosângela, Sérgio, Jéssica, Gilvan, Edvaldo, Wellington, Camila, Thaís, Lúcia, Ítalo). Ele não estava entre os bloqueios da Fase 3 de nenhuma persona, exceto Maria do Carmo e Gilvan; cresceu por contágio no grupo.

## Pré-compromisso

Gravado em 2026-11-17, antes de gerar qualquer persona. Não alterado depois.

### Condição de parada (escolhida pelo usuário)

> "Se o mesmo bloqueio aparecer em 5 ou mais personas, REPROVADO."

"Bloqueio" significa um motivo que a persona aponta como suficiente para não usar ou abandonar o app até 3 meses (não apenas uma reclamação).

### Espectro e lentes

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física | jovem no primeiro emprego CLT, organizado | Power user |
| 2 | Pessoa física | endividado/no vermelho (cartão, empréstimo) | Pragmático |
| 3 | Pessoa física | renda variável (motorista de app, freelancer, diarista) | Pragmático |
| 4 | Pessoa física | desconfiado ("o app do banco já mostra", "uso caderninho") | Cético |
| 5 | Pessoa física | celular simples, internet ruim, pouca memória | Indiferente |
| 6 | Pessoa física | necessidade de acessibilidade (baixa visão, idoso, pouca leitura) | Cético |
| 7 | Pessoa física | curinga: casal que divide as contas da casa | Power user |
| 8 | Pequeno negócio / MEI | vende comida/doce pelo Instagram e WhatsApp, mistura dinheiro de casa e do negócio | Pragmático |
| 9 | Pequeno negócio / MEI | prestador de serviço (manicure, eletricista, cabeleireira) | Indiferente |
| 10 | Pequeno negócio / MEI | comércio com funcionário, caderno de fiado e planilha | Power user |
| 11 | Pequeno negócio / MEI | cético, confia só no app da maquininha/banco | Cético |
| 12 | Já usa outra ferramenta | power user de planilha (Google Sheets com fórmulas) | Power user |
| 13 | Já usa outra ferramenta | usuário de app pronto (Mobills, Organizze ou app do banco) | Indiferente |
| 14 | Quem recomenda | contador que atende MEIs | Cético |
| 15 | Quem recomenda | educador financeiro / criador de conteúdo | Pragmático |
| 16 | Quem cuida da casa | mãe/pai que administra o orçamento da família e ajuda filho adulto | Indiferente |

Lentes: Power user 4, Pragmático 4, Cético 4, Indiferente 4.

### Lacunas e desvios de método

- **Sem navegador.** A extensão Claude in Chrome estava desconectada. O app subiu no Docker (`localhost:5173`, HTTP 200), mas as telas não foram percorridas. O bloco Produto foi escrito a partir dos textos de tela em `src/components/`. Ninguém "viu" o app de verdade: personas reagiram a uma descrição.
- **Persona 16 (Lúcia) quebrou a ordem das fases**: escreveu as fases 2 e 3 antes de ler os arquivos delas, percebeu, apagou e reescreveu depois de ler na ordem. As respostas finais vêm da ordem certa, mas pode haver contaminação.
- **Fase 3 apresenta 14 pontos fracos em lista.** Isso tende a puxar notas para baixo (ver "Sinal de alerta de viés").
- Nenhuma persona citou termos de código (`localStorage`, React, hook). "JSON" aparece porque a pergunta da Fase 2 o citava.

## Adesão prevista por segmento [especulação]

Nota = chance de ainda estar usando em 3 meses (0 a 10). "Usariam" = respondeu sim ou talvez na Fase 3.

| Segmento | N | Nota F3 | Nota R3 | Usariam | Abandonariam | Motivo principal |
|---|---|---|---|---|---|---|
| Pessoa física | 7 | 1,7 | 1,4 | 1 (Ítalo, talvez) | 6 | dados num aparelho só; sem lembrete de vencimento, sem conta fixa; linguagem (50/20/30) que não cabe na renda |
| Pequeno negócio / MEI | 4 | 1,8 | 1,5 | 1 (Kelly, talvez) | 3 | sem fiado/contas a receber; digitar o que a maquininha já mostra |
| Já usa outra ferramenta | 2 | 1,0 | 1,0 | 0 | 2 | não importa extrato/CSV; sem data; planilha faz mais |
| Quem recomenda | 2 | 2,5 | 2,0 | 1 (Jéssica, talvez) | 1 | sem autor identificável, sem data nem relatório de faturamento; não indicariam |
| Quem cuida da casa | 1 | 1,0 | 1,0 | 0 | 1 | família não lança junto; problema é falta de dinheiro, não de anotar |
| **Total** | **16** | **1,69** | **1,44** | **3 talvez, 0 sim** | **13** | |

## Funcionalidades mais e menos valorizadas [especulação]

**Mais valorizadas** (contagem de personas que citaram positivamente):

1. **Grátis, sem cadastro, sem CPF, sem login** — 13 a 14. Foi o único ponto elogiado quase por unanimidade, inclusive pelos céticos. Ironia: a mesma ausência de conta é a causa do bloqueio "dados presos no aparelho".
2. **Resultado do Negócio ("lança venda e gasto e ele diz se sobrou")** — Kelly, Wellington (para outros), Edvaldo (para outros). A promessa de "saber se lucro" foi a única que gerou vontade real de testar.
3. **Exportar CSV** — Ítalo, Thaís, Camila. Valorizado pelos power users como "saída de emergência" para a planilha.
4. **Leve no celular / abre no navegador** — Edvaldo, Jéssica.

**Menos valorizadas ou rejeitadas:**

- **Regra 50/20/30** — 9 das 16 não entenderam ou acharam que não cabe na renda ("quem é que ganha dois mil e quinhentos e separa em estilo de vida?", José Cícero). "Prioridades Financeiras" e "Estilo de Vida" soaram "chique" (Jéssica) para quem ganha um salário mínimo. Quem conhece (Ítalo, Thaís, Camila, Sérgio) acha engessado.
- **Diagrama de Pareto** — só quem tem formação (Ítalo, Camila, Sérgio, Jéssica, Wellington) entendeu. Os demais: "parece nome de professor" (Gilvan), "não faço ideia" (Kelly). O contador previu: "o cliente vai olhar e dizer que diabo é isso".
- **Margem** — entendida "mais ou menos, é o que sobra".
- **Exportar JSON** — ninguém fora da área sabe o que é; vira "arquivo" no vocabulário das personas.
- Tema escuro, barras de progresso, mover/copiar despesa: quase nunca citados (2 a 3 personas). Não pesam na decisão.

## Atritos de uso [especulação]

Do mais citado ao menos citado (personas que mencionaram em qualquer fase).

| # | Atrito | Qtd | Quem |
|---|---|---|---|
| 1 | Dados só no aparelho; limpar navegador ou trocar de celular apaga tudo; backup manual ninguém lembra | 12+ | quase todos; Jéssica orientou backup mensal; Thaís e Bruno: "backup manual eu esqueço" |
| 2 | Sem data nos lançamentos | 12 | Sérgio, Camila, Wellington, Edvaldo ("data por semana"), Lúcia, Josilene… |
| 3 | Sem lembrete de vencimento | 11 | Josilene, Kelly (DAS), Lúcia, Wellington… |
| 4 | Não se sabe quem fez; sem contato nem política de privacidade | 10 | Maria do Carmo, Rosângela, Sérgio, Gilvan, Jéssica… |
| 5 | Sem conta fixa/recorrente ("parcela todo mês de novo") | 9 | Josilene, Bruno, Ítalo, Lúcia… |
| 6 | Tudo digitado à mão; sem importar extrato, Uber, maquininha, planilha | 9 | Edvaldo, Bruno, Gilvan, Camila, Wellington, Kelly, Damião, José Cícero… |
| 7 | Sem fiado / contas a receber / cobrança | 8 | José Cícero, Wellington, Kelly, Damião, Gilvan |
| 8 | Linguagem difícil (50/20/30, Pareto, margem, JSON) | 9 | Josilene, Edvaldo, Damião, Maria do Carmo, Kelly, José Cícero, Gilvan, Bruno, Lúcia |
| 9 | Sem uso compartilhado (casal, família, esposa no caixa) | 4 | Thaís, Lúcia, Wellington, Rosângela (filha) |
| 10 | Acessibilidade: letra pequena, sem voz, texto em inglês | 3 | Maria do Carmo, Damião (áudio), José Cícero (áudio) |
| 11 | Celular sem espaço, sem sinal | 2 | Damião, Josilene |

## O que faria abandonar / recomendar [especulação]

**Abandonar** (já na primeira semana, segundo as personas):
- perder os dados uma vez (unânime entre quem lançaria algo);
- ter que lançar a mesma parcela de novo no mês seguinte;
- esquecer de abrir o app por alguns dias (Bruno, Edvaldo);
- descobrir que não serve para declarar o MEI (Sérgio, Gilvan).

**Recomendar** — ninguém recomendaria hoje. As condições ditas por elas:
- **Jéssica (influenciadora):** autor identificável + backup automático. "Sem backup automático e sem saber quem fez, o risco é de vocês."
- **Sérgio (contador):** data, relatório de faturamento, autor; aí "testo seis meses com um cliente".
- **Rosângela:** a filha usar meses antes sem sumir nada.
- **Gilvan:** só se o contador mandar.

## Dinâmica do grupo [especulação]

- **Ninguém subiu de nota. Quatro desceram.** Média: 1,69 (F3) → 1,56 (R2) → 1,44 (R3). Ítalo 4→3, Kelly 4→3, Jéssica 3→2, Edvaldo 2→2→1.
- **Influenciador central: Sérgio (contador).** Citado como maior influência por 5 personas (Ítalo, Wellington, Gilvan, Camila, Kelly). A frase "pra MEI declarar faturamento não serve" encerrou a conversa no segmento Negócio. Gilvan transferiu a decisão para ele; Sérgio respondeu "não use meu nome de desculpa".
- **Contágio da desconfiança: Maria do Carmo.** O áudio "Quem fez esse site? Não tem nome nem telefone" virou o tema dominante da rodada 2. Antes do grupo, só 2 personas tinham autoria como bloqueio; depois, 11 a mencionam.
- **Jéssica recuou em público.** Postou o link, no mesmo minuto avisou do risco de perder dados, e na rodada 3 disse que não vai indicar. Quatro personas citaram o recuo dela como o que mais pesou ("se nem ela indica…").
- **Pares por realidade parecida:** Damião ↔ José Cícero (obra, cansaço, anotar devedor por áudio); Lúcia ↔ Thaís (família/casal não lança junto); Bruno ↔ Edvaldo ↔ Josilene (digitar e relançar parcela).
- **Damião saiu do silêncio** na rodada 2 só para concordar com José Cícero. Indica que o público de baixa escolaridade só fala quando vê alguém igual.
- **Dúvidas repetidas (falha de onboarding):** "quem fez?", "onde fica salvo?", "o que é Pareto?", "precisa fazer backup?". Nenhuma persona perguntou "precisa criar conta?" — essa parte o produto comunica bem.
- **Elogio solitário que não pegou:** Kelly disse que o Negócio é bom para quem vende; ninguém respondeu a esse ponto, e ela mesma recuou.

## Sinais adversariais

As rejeições, uma por uma, sem suavizar.

1. **Josilene (endividada, 2/10):** "Pra quem tá no aperto igual eu, ainda num serve." Precisa de lembrete de vencimento e "quanto sobra até o pagamento". O app não faz nenhum dos dois.
2. **Edvaldo (motorista de app, 2→1):** "Pra motorista de app como eu, é trabalho demais." Quer lucro real da semana sem digitar corrida.
3. **Rosângela (desconfiada, 1/10):** caderno de 25 anos "nunca saiu do ar nem vazou meus dados". O app não prova que é melhor.
4. **Damião (servente, 1/10):** celular cheio, sem sinal, lê com dificuldade. "Anotar não vai fazer o dinheiro render."
5. **Maria do Carmo (68, baixa visão, 1/10):** nem abriu o link. Letra pequena, sem voz, inglês na tela, autor desconhecido, medo de golpe.
6. **Thaís (casal, 1/10):** sem login, sem edição conjunta, sem divisão por renda. Volta para Sheets + Splitwise.
7. **Kelly (MEI de doce, 4→3):** a única que chegou perto de usar. Desistiria sem fiado, sem lembrete da DAS e com medo de perder dados.
8. **José Cícero (eletricista, 1/10):** quer anotar quem deve e cobrar no WhatsApp; o app não tem isso e fala "margem" e "Pareto".
9. **Wellington (mercadinho, 1/10):** sem fiado, sem importar a planilha, sem acesso para a esposa. "Se a ferramenta não fizer mais que minha planilha, não troco."
10. **Gilvan (lanchonete, 1/10):** "a maquininha já mostra o que entrou"; digitar de novo é retrabalho. Desconfia do autor.
11. **Camila (planilha avançada, 1/10):** não importa CSV, sem data, número não auditável.
12. **Bruno (app pronto, 1/10):** "igual o Mobills que eu larguei". Só usaria se puxasse do Nubank sozinho.
13. **Sérgio (contador, 2/10):** não indica: sem data, sem relatório de faturamento, sem autor, sem clareza sobre onde ficam os dados (LGPD).
14. **Jéssica (influenciadora, 3→2):** não indica para 23 mil seguidores. Risco reputacional de seguidor perder dados.
15. **Lúcia (cuida da casa, 1/10):** "o que falta é real, não aplicativo". Porcentagens de investimento não fazem sentido para ela.
16. **Ítalo (jovem CLT, 4→3):** o mais próximo do público-alvo. Falta conta fixa, meta de poupança e sincronização celular/PC.

Peso maior (regra 4): Josilene, Kelly e Edvaldo são perfis típicos do público que o app diz atender (assalariado no aperto, MEI que vende pelo WhatsApp, renda variável). As três rejeições são fortes e concretas.

## Sinal de alerta de viés

- **Aprovação: 0%** ("sim" = 0 de 16; "talvez" = 3; nota média final 1,44). O alerta de "personas simpáticas demais" (> 80%) **não se aplica**.
- **Risco oposto, registrado:** as personas podem estar **adversariais demais**. Motivos:
  - a Fase 3 entrega 14 pontos fracos em lista, o que ancora a conversa nos defeitos;
  - 12 das 16 personas têm lente Cético, Indiferente ou perfil de baixa renda com motivo explícito para não adotar (atrito pedido no Passo 2);
  - o modelo das personas é o mesmo para todas; o grupo convergiu rápido demais (nenhuma divergência na rodada 3), o que é típico de LLM e menos típico de grupo real;
  - nenhum persona experimentou o app de fato.
- Mesmo descontando esse viés, os bloqueios "digitar tudo" e "perder dados" aparecem já na Fase 2, antes de a lista de pontos fracos ser mostrada, em boa parte das personas. Isso sugere que não são só efeito da lista.

## Recomendações [especulação]

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas | Onde mexer (opcional) |
|---|---|---|---|---|---|---|
| 1 | Geral | Identificar quem fez: página "Sobre", contato, política de privacidade em 1 parágrafo ("seus dados não saem deste aparelho") | adicionar | maior gatilho de desconfiança no grupo; custo baixo | 11 | `src/App.jsx` (rodapé/sidebar) |
| 2 | Geral | Proteger contra perda de dados: lembrete de backup periódico, botão "salvar cópia no WhatsApp/Drive"; a médio prazo, conta opcional com sincronização | adicionar | bloqueio que disparou a parada (6) e o mais citado | 12 | `src/utils/exportImport.js`, hooks; backend na branch `deploy-server` |
| 3 | Orçamentos + Negócio | Data em cada lançamento (e filtro por mês/semana) | adicionar | base para vencimento, relatório e declaração MEI | 12 | `useBudgets.js`, `useBusiness.js`, forms |
| 4 | Orçamentos | Conta fixa/recorrente que se repete todo mês | adicionar | "parcela todo mês de novo ninguém aguenta" | 9 | `useBudgets.js` (`copyBudget` já é meio caminho) |
| 5 | Orçamentos | Lembrete de vencimento + "quanto sobra até o próximo pagamento" | adicionar | pedido central da persona endividada típica | 11 | novo campo de vencimento; tela inicial |
| 6 | Geral | Trocar jargão por linguagem simples: "Gastos Essenciais/Prioridades/Estilo de Vida" → "Contas da casa / Guardar / Lazer"; Pareto → "Onde vai mais dinheiro"; margem → "quanto sobrou de cada R$ 100"; esconder o 50/20/30 atrás de "sugestão" | mudar | 9 não entenderam; "soa chique" | 9 | `useCategories.js`, `ParetoChart.jsx`, `PeriodSummary.jsx` |
| 7 | Negócio | Fiado / "a receber" com nome do cliente e botão "cobrar no WhatsApp" | adicionar | bloqueio de todo o segmento Negócio | 5 | `useBusiness.js`, `IncomeForm.jsx` |
| 8 | Geral | Importar CSV de extrato (Nubank/Inter) e planilha | adicionar | bloqueio que disparou a parada (5) | 5–9 | `src/utils/exportImport.js` |
| 9 | Negócio | Relatório de faturamento anual (para DASN do MEI) | adicionar | condição do contador para indicar | 3 | depende de #3 |
| 10 | Geral | Lançamento rápido em 1 toque/1 tela; estudar entrada por voz | mudar | "digitar cansado"; celular simples | 4 | forms |
| 11 | Geral | Acessibilidade: fonte maior opcional, remover inglês ("Finance Workspace") | mudar | baixa visão; inglês citado como sinal de "não é pra mim" | 2–3 | `src/App.jsx`, `index.css` |
| 12 | Geral | Importar backup sem duplicar (substituir ou detectar repetidos) | mudar | risco de duplicar ao seguir o conselho de backup | (técnico) | `BudgetModule.jsx`, `BusinessModule.jsx` |

Ordem sugerida: 1 e 6 são baratos e atacam confiança e compreensão; 2, 3, 4 e 5 atacam o motivo de abandono; 7, 8 e 9 são o que o segmento Negócio pede para levar a sério.

## Comparação com o MiroFish

Não existe resultado do Budget App em `/home/luan/Documentos/Projetos/MiroFish/` (só `resultados-formandos/`). Sem comparação. Se rodar o MiroFish para o Budget App, lembrar: concordância entre os dois **não** é validação, os dois são LLM.

## O que só usuários reais respondem

**Perguntas abertas:**
1. Alguém de baixa renda realmente lançaria gastos à mão por 2 semanas se o app fosse mais simples, ou "digitar" é um bloqueio absoluto?
2. A desconfiança sobre o autor some com uma página "Sobre" simples, ou precisa de marca/instituição conhecida?
3. Quantas pessoas de fato limpam o navegador ou trocam de celular em 3 meses? O medo de perder dados é maior que o risco real?
4. MEIs como a Kelly voltariam ao app só pelo "quanto lucrei este mês", mesmo sem fiado?
5. Termos como "margem" e "Pareto" atrapalham quem não entende, ou só são ignorados?

**Plano curto de validação:**
- **Quem entrevistar:** 5 pessoas físicas de rendas diferentes (pelo menos 2 até 2 salários mínimos e só com celular), 3 MEIs (1 de comida, 1 de serviço, 1 com fiado), 1 contador.
- **5 perguntas:**
  1. "Como você soube, no mês passado, quanto sobrou?"
  2. "Mostre como você anota uma conta hoje."
  3. "O que você faria se perdesse todas as anotações de um mês?"
  4. "O que te faria confiar num site de dinheiro que você não conhece?"
  5. (MEI) "Quanto você lucrou no último mês? Como sabe?"
- **Teste de usabilidade** (no celular da própria pessoa, sem ajuda, cronometrado):
  1. "Crie o orçamento deste mês e lance 3 gastos."
  2. (MEI) "Lance 2 vendas e 2 gastos e me diga se teve lucro."
  3. "Agora abra em outro navegador e encontre seus dados." Observar a reação quando não estiverem lá.
  4. "Salve uma cópia para não perder." Observar se acha e entende "Exportar JSON".
