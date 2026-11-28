# Simulação de usuários do Budget App — simulação 9: Família, casal e sócios [especulação]

2026-11-20 · 16 personas novas · foco: como dividir orçamento e negócio entre várias pessoas? · modelo das personas: sonnet · branch `docker-local` (app igual ao commit `5b5707e`)

## Resultado: REPROVADO

Condição de parada (texto exato do pré-compromisso):

> "Se 8 ou mais das 16 disserem que, do jeito que o site é hoje (dados num só aparelho, sem conta), não conseguiriam usá-lo junto com o parceiro/família/sócio, REPROVADO."

**Disparou com folga: 15 de 16 responderam `DIVIDIRIA: não` (o limite era 8).** [especulação]

- A única "sim" (Cláudia Maria, assistente social) não é uso compartilhado de verdade: ela lança tudo no próprio celular e mostra a tela para a mãe no domingo.
- Jeito que tentariam: 14 "nenhum", 1 "um celular só", 1 "cópia pelo WhatsApp". **Ninguém escolheu "cada um no seu"** como solução; quem citou disse que "é o que já existe" (caderno de um, planilha do outro).
- Nota média de chance de uso em 3 meses: **1,69 → 1,62** (Fase 4 → R3), a mais baixa das 9 simulações. Usaria: 1 sim, 12 talvez, 3 não.
- Na rodada 3, com uma proposta de versão com conta (que **não existe**), 7 de 16 dividiriam e a nota hipotética foi 4,69. Mesmo assim, a proposta não passaria na própria condição de parada (9 continuariam "não").

## Pré-compromisso

Gravado antes de gerar as personas. Não alterar depois.

### Condição de parada (escolhida pelo usuário)

> "Se 8 ou mais das 16 disserem que, do jeito que o site é hoje (dados num só aparelho, sem conta), não conseguiriam usá-lo junto com o parceiro/família/sócio, REPROVADO."

Definição operacional, fixada agora: a experiência é revelada em 4 fases (problema → produto → usar junto → pontos fracos). Ao fim da Fase 3, cada persona escreve `DIVIDIRIA: sim | não` (sim = do jeito que o site é hoje, conseguiria usar junto com a pessoa com quem divide o dinheiro por pelo menos um mês). Se 8 ou mais responderem "não", o resultado é REPROVADO. A resposta é gravada na Fase 3 e não muda depois.

### Espectro e lentes

Personas novas (não são as das simulações 1 a 8), com peso em casais, famílias e comércio com sócio ou funcionário. Cada persona responde por si, mas imagina a reação da outra pessoa.

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física (casal) | recém-casados, os dois CLT, dividem 50/50 | Pragmático |
| 2 | Pessoa física (casal) | só um trabalha fora; quem fica em casa administra o dinheiro | Cético |
| 3 | Pessoa física (casal) | um tem dívida no cartão que o outro não sabe | Cético |
| 4 | Pessoa física (família) | separado(a), paga ou recebe pensão, filho em duas casas | Pragmático |
| 5 | Pessoa física (família) | mãe solo com filho(a) jovem aprendiz que ajuda em casa | Indiferente |
| 6 | Pessoa física (moradia) | três amigas que dividem aluguel e contas numa república | Power user |
| 7 | Pessoa física (família) | irmãos que dividem o sustento dos pais idosos | Power user |
| 8 | Pessoa física (casal) | casal de idosos aposentados; a neta ajuda | Indiferente |
| 9 | Pessoa física (casal) | casal homoafetivo com contas conjuntas e separadas | Pragmático |
| 10 | Pequeno negócio / MEI | casal que toca uma lanchonete; dinheiro da casa e do negócio misturado | Pragmático |
| 11 | Pequeno negócio / MEI | dois sócios numa barbearia que dividem o lucro | Cético |
| 12 | Pequeno negócio | mercadinho com funcionário no caixa | Power user |
| 13 | Pequeno negócio / MEI | dona de salão com manicures que ganham comissão | Indiferente |
| 14 | Pessoa física (família) | família que junta dinheiro para uma reforma ou festa | Indiferente |
| 15 | Quem recomenda | contador que atende sócios e casais MEI | Cético |
| 16 | Quem recomenda | assistente social do CRAS que orienta famílias | Pragmático |

Lentes: Pragmático 5, Cético 4, Indiferente 4, Power user 3.

### Método

- Fase 1: problema às cegas, com foco em como dividem o dinheiro hoje. Fase 2: produto como está (igual à simulação 7). Fase 3: o que acontece de verdade quando a outra pessoa quer ver e lançar (um celular só, cada um no seu, cópia pelo WhatsApp), conferido em `src/utils/importMerge.js`. Fase 4: pontos fracos de uso compartilhado.
- Saída: `NOTA`, `BLOQUEIO`, `USARIA`, `DIVIDIRIA` (gravado na Fase 3), `CONTA` (criariam conta com e-mail/telefone: sim | talvez | não), insumo para a simulação 10.
- Grupo: 3 rodadas no "Finanças em Dia – PE".
- Limitação: cada persona é uma pessoa só; a reação do parceiro ou sócio é imaginada por ela.

## Por que não dividiriam: três forças [especulação]

| Força | O que é | Quem (pesa como bloqueio principal) | Qtd |
|---|---|---|---|
| **1. Não junta** | sem conta nem sincronização; cópia pelo WhatsApp vira "Nov-2026 (importado)"; não mostra quem lançou; não divide nem acerta contas | Thaís, Mariana, Adriano, Felipe, Wellington, Rogério, Edvaldo | 7 |
| **2. Expõe demais** | quem pega o celular vê tudo; não há parte privada nem senha; o funcionário veria a retirada | Marlene, Diego, Rosilene, Raimundo, Josefa, Antônio Carlos, Sandra, Cláudia | 8 |
| **3. A outra pessoa não usa app** | marido que "só confia no banco", esposa com caderno e celular básico, ex-marido que confunde senha, avó que não lê, família que "só manda áudio" | Marlene, Janaína, Raimundo, Edvaldo, Josefa (e, como segundo motivo, Silvana de Adriano, Vera de Sandra, Daniela de Rogério) | 5 (+3) |

Seis personas escondem algo de quem divide o dinheiro com elas: Diego (R$ 11.800 em dívidas), Rosilene (crediário atrasado, do filho), Janaína (cartão de loja e a ajuda da mãe, do ex-marido), Antônio Carlos (dívida de R$ 22 mil, da esposa), Marlene (a lata de R$ 300) e Raimundo ("a cerveja" e uma dívida). Para elas, compartilhar sem parte privada não resolve: cria um problema.

## A proposta da rodada 3 (versão com conta) [especulação]

O criador descreveu no grupo: conta opcional por e-mail ou telefone, orçamento compartilhado por convite no WhatsApp, registro de quem lançou e de quem apagou, parte "só minha", "quem pagou o quê" com acerto, e permissões no Negócio (funcionário só lança vendas). Dados num servidor.

| | Site hoje | Com a proposta |
|---|---|---|
| Dividiriam | 1 de 16 | **7 de 16** |
| Nota média (chance de usar junto em 3 meses) | 1,62 | 4,69 |
| Criariam conta | 4 sim / 8 talvez / 4 não (Fase 4) | 7 sim / 6 talvez / 3 não (R3) |

**Quem a proposta trouxe:** os dois casais com renda e celular parecidos (Thaís, nota 7; Felipe, 7), a república (Mariana, 6), o mercadinho com funcionário (Antônio Carlos, 7), os sócios da barbearia (Wellington, 1 → 6), o salão (Sandra, só com a manicure que usa celular) e a assistente social (5, condicionada à LGPD).

**Quem continua fora, e por quê:**
- **A outra pessoa não vai entrar** (força 3 não se resolve com software): Marlene, Raimundo, Edvaldo, Josefa, Janaína. Adriano (os irmãos não aderem) e Rogério (em casa, "a Daniela diria: manda áudio") também.
- **O registro de quem apagou assusta quem esconde algo**: Diego ("o rastro de quem apagou assusta"), Rosilene ("registrar quem lançou vira cobrança em casa").

### A tensão principal: rastro versus vigilância

O mesmo recurso divide o grupo ao meio:

- **Quer rastro forte** (registro de quem lançou e apagou, que não pode ser apagado): sócios e negócio (Wellington: "tem que ser igual pros dois sócios, quem garante que ninguém apaga o histórico?"; Antônio Carlos; Rogério: "o que ninguém prova depois não existe") e Janaína, que quer o registro como prova para a Defensoria.
- **Tem medo do rastro** em casa: Mariana ("vigiar demais vira tribunal"; a frase circulou e foi citada por 6 personas), Adriano ("não pode virar cobrança entre irmãos"), Rosilene, Edvaldo, Josefa, Marlene ("se o outro vê quando eu apago, vira fiscal"), Raimundo e Diego.

Leitura: no **Negócio**, histórico completo e igual para todos os sócios; em **casa**, "quem lançou" leve, sem destacar exclusões, e a parte "só minha" fora de qualquer histórico. [especulação]

### O medo do servidor (16 de 16)

Todas as 16 citam o servidor no medo da rodada 3. Mesmo quem toparia condiciona a conta a garantias:
- **exportar tudo e apagar a conta quando quiser** (Mariana, Adriano, Antônio Carlos, Thaís, Rogério);
- **quem acessa os dados** e LGPD com consentimento, principalmente para famílias vulneráveis (Cláudia, Rogério);
- **a parte "só minha" tem de ser invisível de verdade**, inclusive para quem administra (Thaís, Felipe, Sandra);
- **continuidade**: "projeto de uma pessoa só; quem responde se cair?" (Rogério);
- **golpe**: código por SMS e telefone num servidor lembram golpe (Raimundo, Josefa, Marlene, Diego).

Esse é o ponto de partida da simulação 10 (Conta e sincronização).

## Dinâmica do grupo [especulação]

- **Rodada 2: ninguém mudou de nota** (15 iguais, Cláudia caiu de 3 para 2). O grupo apenas confirmou as queixas.
- **Duas vozes organizaram a conversa**: Rogério (contador) e Wellington (barbeiro) fixaram "sem histórico não prova nada", citados por 6 personas; Mariana fixou "vigiar demais vira tribunal", citada por 6. As duas frases definem o requisito.
- **Os que escondem algo se reconheceram sem se expor**: Marlene, Rosilene e Raimundo trocaram apoio ao caderno ("ninguém abre sem eu deixar"); Diego não postou nada nas três rodadas, mas disse que ler Rosilene e Cláudia o fez "menos sozinho".
- **Na rodada 3, a proposta mudou mais o negócio do que a casa**: Wellington (1 → 6), Antônio Carlos (2 → 7) e Sandra (1 → 4) subiram por causa de permissões e histórico; nas famílias com alguém sem app, a nota hipotética ficou entre 2 e 4.
- **Pedido novo que ninguém previu**: Janaína quer o registro como prova da pensão; Felipe quer mudar o percentual de divisão por mês (60/40); Sandra pergunta se gorjeta e empréstimo ficariam de fora; Raimundo e Cláudia querem a pessoa sem app "vendo na tela de quem lança".

## Sinais adversariais

- **Diego (vendedor, Cético), nota 1:** esconde R$ 11.800 da esposa. Não postou no grupo. Mesmo com a parte "só minha", "o rastro de quem apagou assusta". O app compartilhado é uma ameaça para ele, não uma ajuda.
- **Marlene (do lar, administra o salário do marido), nota 1, proposta 2:** "Se o outro vê quando eu apago, vira fiscal." O marido não aceita nem convite no WhatsApp.
- **Rosilene (mãe solo), nota 1, proposta 3:** "Tem coisa que mãe não mostra pra filho"; o filho "largaria em dois dias".
- **Raimundo (72, casal de idosos), nota 2, proposta 3:** celular de tecla, a esposa não lê; "código por SMS e dado em servidor me dá medo de golpe".
- **Josefa (família juntando para a reforma), nota 2, proposta 3:** "Lá em casa o povo só usa áudio no zap, arquivo ninguém manda."
- **Rogério (contador), nota 1, proposta 6:** indicaria a versão com conta para clientes, mas "dado de cliente em servidor de projeto de uma pessoa só" e LGPD seguram.
- **Cláudia (CRAS):** alerta que, no público do CRAS, há mulheres que escondem o benefício do companheiro. Um orçamento compartilhado sem parte privada pode virar ferramenta de controle.

## Sinal de alerta de viés

- Aprovação do site como é hoje: **1 de 16 "usaria: sim" (6%)**. Sem sinal de personas simpáticas.
- A nota da proposta (4,69; 7 "dividiria") é **hipotética e provavelmente otimista**: pessoas costumam aprovar recursos descritos e não usá-los depois. Além disso, a proposta foi apresentada pelo próprio criador, no grupo, o que tende a gerar boa vontade.
- Cada persona imagina a reação do parceiro; quem decide de verdade (a esposa, o sócio, o funcionário) não foi entrevistado. A "força 3" pode estar subestimada ou superestimada.

## Recomendações [especulação]

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas | Precisa de servidor? | Onde mexer |
|---|---|---|---|---|---|---|---|
| 1 | Geral | **Orçamento e negócio compartilhados** por convite (link no WhatsApp), com conta opcional; quem não quer conta continua só no aparelho | adicionar | força 1; 7 dividiriam com a proposta | 15 | sim | branch `deploy-server` |
| 2 | Geral | **Parte "só minha"** por pessoa, fora do compartilhamento e de qualquer histórico, invisível inclusive para o administrador | adicionar | força 2; sem isso, compartilhar expõe dívidas | 11 | sim (com conta) | modelo de dados no servidor |
| 3 | Negócio | **Histórico de quem lançou, mudou e apagou**, que ninguém apaga, igual para todos os sócios | adicionar | "sem histórico não prova nada" | 6 | sim | `deploy-server` |
| 4 | Orçamentos | **"Quem lançou" leve em casa**, sem destacar exclusões e sem placar de "quem gastou mais" | adicionar | "vigiar demais vira tribunal" | 8 | sim | `deploy-server` |
| 5 | Negócio | **Papéis**: funcionário só lança vendas, não vê resultado nem retirada; sócio vê tudo | adicionar | mercadinho, salão e lanchonete | 4 | sim | `BusinessModule.jsx` + servidor |
| 6 | Orçamentos | **Quem pagou o quê e acerto do mês**, com divisão por percentual ajustável (50/50, 60/40, por renda) | adicionar | casais e república | 5 | não (funciona num celular só); melhor com servidor | `src/components/budget/`, novo campo `paidBy` na despesa |
| 7 | Geral | **Garantias do servidor visíveis antes de criar conta**: exportar tudo, apagar a conta, quem acessa, LGPD e plano se o projeto parar | adicionar | aparece no medo de todas as 16 | 16 | sim | `AboutPage.jsx` + termos |
| 8 | Geral | **Restaurar cópia que junta por lançamento**, e não "Nov-2026 (importado)" ao lado | mudar | melhora o "jeito 3" já, sem servidor | 6 | não | `src/utils/importMerge.js` |
| 9 | Geral | **Participante sem app**: quem não usa o site recebe um resumo pelo WhatsApp (texto ou link só de leitura) | adicionar | força 3: marido, avó, ex-marido, família do áudio | 7 | parcial | `ReceivableActions.jsx` (já abre o WhatsApp) como modelo |
| 10 | Geral | **PIN local para abrir o site** (ou a parte "só minha") quando o celular é compartilhado | adicionar | "quem pega o celular vê tudo" | 8 | não | `App.jsx` |
| 11 | Negócio | **Comissão por profissional** e gorjeta fora do resultado | adicionar | salão | 1 | não | `BusinessModule.jsx` |
| 12 | Geral | **Registro exportável como prova** (PDF com datas de quem lançou), para pensão e sociedade | adicionar | Janaína, Wellington | 2 | sim (para valer como prova) | `AnnualReport.jsx` como modelo |

Prioridade sugerida: 8, 10 e 6 dão para fazer já, sem servidor, e melhoram o "jeito 1" e o "jeito 3". 1, 2, 3, 4, 5 e 7 dependem da decisão da simulação 10. **2 (parte "só minha") e 7 (garantias) são pré-requisitos de 1**: sem eles, compartilhar piora a vida de quem mais precisa.

## Comparação com o MiroFish

Sem execução do MiroFish nesta rodada.

## O que só usuários reais respondem

1. **Entrevistar os dois lados do casal ou da sociedade**, separadamente: a pessoa que não usa app toparia mesmo um convite? A simulação só ouviu um lado.
2. **Parte "só minha"**: casais reais aceitariam um app que deixa o parceiro esconder gastos? Ou isso vira motivo de briga ("por que você precisa de parte escondida?")?
3. **Rastro em casa**: testar duas versões (com e sem "fulano apagou") com 5 casais; qual gera mais uso e menos briga?
4. **Sócios e funcionários**: o histórico que ninguém apaga é suficiente para eles confiarem? E um funcionário aceita lançar num sistema que o dono vê?
5. **CRAS e violência patrimonial**: conversar com assistentes sociais reais sobre o risco de um orçamento compartilhado virar ferramenta de controle, e o que a parte privada precisa garantir.
6. **Servidor**: quantas pessoas criariam conta de verdade (simulação 10) e quais garantias precisam ver antes.
