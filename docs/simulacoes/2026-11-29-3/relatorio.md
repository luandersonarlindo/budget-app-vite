# Simulação de usuários do Budget App [especulação]

2026-11-29 · série 2, simulação 3 · 16 personas novas · tema: primeiro uso no visual novo · personas em subagentes Sonnet

## Resultado: APROVADO (pela condição de parada), com alerta de viés

**Condição de parada:** "Se 6 ou mais das 16 personas, sozinhas, não conseguirem anotar o primeiro gasto e vê-lo na lista, REPROVADO."

**Não disparou.**
- **Quem travou:** só **1 de 16** (P01, que lê soletrando) não conseguiu anotar o pão sozinho na Tela 3.
- **Quem anotou:** os outros 15, quase todos pelo lançamento rápido ("pão 8,50" + Lançar).
- **Achar na lista:** os 16 acharam o gasto na Tela 4.

O resultado precisa de duas ressalvas:
1. **A taxa de sucesso, 94%, passou do limite de 80% da skill.** A tela foi descrita em texto, e a persona não sente letra pequena, mão trêmula nem tela trincada. É o teto, não o número real.
2. **Anotar não é usar.** A nota média caiu de **4,56 para 3,81** nas rodadas do grupo, e ninguém disse "USARIA: sim". Os motivos:
   - **tudo nasce "Pendente"**, mesmo o que já foi pago (os 16 reclamaram);
   - **a tela do mês tem coisa demais** (15 prefeririam só o campo e a lista);
   - **os tipos "Essencial / Reserva / Lazer"** com porcentagem não dizem nada (14 prefeririam "Mercado", "Contas da casa", "Transporte");
   - **o grupo concluiu que não há backup nem senha**, porque esses recursos não aparecem no primeiro uso, e 10 personas baixaram a nota por isso.

## Errata (2026-11-29, depois do commit)

**O briefing desta simulação tinha um erro, e o principal atrito do relatório vem dele.**
- **O que o briefing dizia:** a Tela 4 e o Bloco 3 diziam que todo gasto novo entra como "Pendente", inclusive o pão anotado pelo lançamento rápido.
- **O que o código faz:** o lançamento rápido grava o gasto como **"Pago"**, com a data de hoje (`src/components/BudgetModule.jsx:223`). Só o formulário "Adicionar gasto" começa em "Pendente" (`src/components/ExpenseForm.jsx:42`).

**Consequências:**
- **O atrito nº 1 ("tudo nasce Pendente", 16 personas) vale só para quem usa "Adicionar gasto".** Pelo caminho que 15 de 16 usaram, o lançamento rápido, ele não existe.
- **Parte da queda da nota no grupo vem de uma informação errada que nós demos.**
- **A recomendação 1 muda:** no lugar de "gasto novo entra como Pago", fica "o formulário 'Adicionar gasto' começa em 'Pago' quando a data é de hoje ou do passado, e em 'Pendente' quando a data é futura ou a conta é fixa". O que o lançamento rápido já faz fica como está.
- **A condição de parada não muda:** anotar o pão e achá-lo na lista não depende do status.

Os outros atritos (tela do mês cheia, tipos 50/20/30, o que sobra escondido em aba, backup e senha que ninguém vê) não dependem desse erro.

## Pré-compromisso

Gravado antes de gerar as personas.

**Condição de parada (escolhida pelo responsável):** "Se 6 ou mais das 16 personas, sozinhas, não conseguirem anotar o primeiro gasto e vê-lo na lista, REPROVADO."

**Como se mede:** na Tela 3 (anotar o pão de R$ 8,50), cada persona marca "ANOTEI SOZINHO" ou "TRAVEI". Na Tela 4, confirma se acha o gasto na lista. Conta como "não conseguiu" quem travou na Tela 3 **ou** não achou o gasto na Tela 4. A chegada até a Tela 3 é dada: o tema é o primeiro uso, não o cadastro.

**Medidas de apoio** (não decidem o resultado):
- quem marca o pão como "Pago";
- quem conserta o valor;
- quem acha onde ver a conta que vai vencer e o que sobra no mês;
- a nota de 0 a 10 e "USARIA" no fim da Rodada 3.

**Método:** as telas são reveladas uma por vez (Tela 1 → 6), com a pergunta "onde você toca?" e uma tarefa concreta, sem o roteiro inteiro (lição da simulação 6 da série 1).

**Espectro (16 personas, com peso em quem lê pouco ou tem pouca prática com celular):**

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física | Lê devagar (estudou até a 4ª série); no WhatsApp, só manda áudio | Indiferente |
| 2 | Pessoa física | Baixa visão: óculos fortes, letra grande no celular | Pragmático |
| 3 | Pessoa física | Celular simples, tela pequena e memória cheia | Pragmático |
| 4 | Pessoa física | Jovem rápido e impaciente, que odeia campo demais | Power user |
| 5 | Pessoa física | Usa o caderninho há 20 anos e desconfia de tela | Cético |
| 6 | Pessoa física | Primeira vez controlando o dinheiro da casa (acabou de juntar com alguém) | Indiferente |
| 7 | Pessoa física | Diarista com renda variável, que anota por áudio | Pragmático |
| 8 | Pessoa física | Mão trêmula ou dedo grosso; toca errado e tem medo de apagar | Cético |
| 9 | Negócio / MEI | Vende salgado e mistura o dinheiro de casa com o do negócio: não sabe qual cartão abrir | Pragmático |
| 10 | Negócio / MEI | Cabeleireira que só usa Instagram e WhatsApp | Indiferente |
| 11 | Negócio / MEI | Mecânico que mexe no celular com a mão suja, com pressa | Cético |
| 12 | Outra ferramenta | Usuária de app pronto (Mobills ou Organizze) que estranha abas | Power user |
| 13 | Outra ferramenta | Usa planilha no Google Planilhas e quer ver tudo numa tela | Power user |
| 14 | Quem recomenda | Professora da EJA que ensina adulto a usar o celular | Cético |
| 15 | Quem recomenda | Neto ou neta que configura o celular da família | Power user |
| 16 | Quem cuida da casa | Mãe que controla o dinheiro da casa e ajuda um filho adulto | Indiferente |

Lentes: 4 pragmáticos, 4 céticos, 4 power users e 4 indiferentes.

**Regra extra desta série:** personas **novas**. Nenhum nome das simulações anteriores (série 1 e simulações 1 e 2 da série 2) pode se repetir.

## Funil das telas

| Tela | Tarefa | Conseguiram sozinhos | Quem travou ou hesitou |
|---|---|---|---|
| 1. Início | Tocar em "Meu dinheiro de casa" | 16 de 16 | — |
| 2. Quanto entra | Pôr o valor e "Começar" | 16 de 16 (P01 e P07 pelo microfone) | — |
| 3. O mês aberto | **Anotar o pão de R$ 8,50** | **15 de 16** (14 pelo lançamento rápido, P08 por "Adicionar gasto") | **P01** travou: "coisa demais, dois botões iguais de 'Adicionar gasto', não sei a ordem do microfone e do '+ Lançar'" |
| 4. Depois de anotar | Achar o pão na lista | 16 de 16 (P01 só porque já estava anotado) | P01 não consertaria o valor sozinho |
| 5. Opções e status | Anotar a luz com vencimento | 15 de 16 | P01 travou ("campos demais"); P14 anotou, mas não sabia onde veria o aviso |
| 6. Outras abas | Achar o que sobra no mês | 13 de 16 (P07, P12 e P14 só depois de tentar outra aba) | **P01, P09 e P11** não achariam "Sobra depois de pagar tudo" sozinhos |

## Adesão prevista por segmento

| Segmento | Personas | Nota média (R3) | Anotaria sozinho: sim / com ajuda / não | Usaria: talvez / não | Motivo principal |
|---|---|---|---|---|---|
| Pessoa física | P01–P08 | 3,75 | 6 / 1 / 1 | 7 / 1 | Tudo nasce "Pendente"; tela do mês cheia; letra pequena (P02, P08) |
| Negócio / MEI | P09–P11 | 3,67 | 3 / 0 / 0 | 3 / 0 | Não acharam fiado nem como separar casa e negócio |
| Outra ferramenta | P12–P13 | 3,50 | 2 / 0 / 0 | 2 / 0 | Falta tabela do mês, busca e exportar visível |
| Quem recomenda | P14–P15 | 5,00 | 2 / 0 / 0 | 2 / 0 | Elas se viram; os alunos e a família, não |
| Quem cuida da casa | P16 | 3,00 | 1 / 0 / 0 | 1 / 0 | O filho pega o celular e vê tudo |
| **Total** | 16 | **3,81** | **14 / 1 / 1** | **15 / 1** | |

Nenhuma persona disse "USARIA: sim". A nota média caiu nas rodadas (Fase 3 4,56 → Rodada 2 4,31 → Rodada 3 3,81).

## Funcionalidades mais e menos valorizadas

**Mais valorizadas:**
- **Lançamento rápido** ("pão 8,50" + Lançar): 14 de 16 o usaram, e quase todos o indicaram no grupo como "o jeito".
- **Microfone**: decisivo para quem lê pouco (P01, P07); P07 só anotou porque falou.
- **"Apagar" pergunta antes**: acalmou P08 e P14, que temem tocar errado.
- **Botão "Letra"**: P02 deu a dica no grupo ("bota no maior antes de tudo").

**Menos valorizadas ou mal entendidas:**
- **Status "Pendente" em tudo**: os 16 reclamaram em algum momento. "A lista mente" (P06); "toda anotação, um toque a mais" (P04).
- **"Essencial — 50%", "Reserva", "Lazer"**: ninguém entendeu de onde vêm as porcentagens. "Parece curso de educação financeira" (P04); "conversa de escritório" (P11). Vários temem o lazer cair no Essencial sem perceber (P04, P06, P14, P15, P16).
- **Três barrinhas por tipo** (Limite, Gasto, Disponível): "nove números que eu não olho" (P04).
- **"Importar extrato (CSV)"**: ninguém do público central sabe o que é (P11: "botão de CSV que eu nem sei o que é").
- **"⋯ Opções"**: ninguém achou Editar sozinho na Tela 4; P08 quer editar e apagar longe do dedo.

## Atritos de uso (do mais citado ao menos citado)

1. **Tudo entra como "Pendente"** (16): o que já foi pago aparece como devido, e a pessoa precisa de um toque a mais em cada gasto.
2. **Tela do mês cheia de caminhos** (15 disseram que "só o campo e a lista" seria melhor): dois "Adicionar gasto", "Importar extrato", "Lançar", microfone e três abas. P01 desistiu por isso.
3. **Tipos abstratos com porcentagem** (14 disseram que "Mercado", "Contas da casa" e "Transporte" seriam melhores). P12 e P13 querem, além disso, criar e renomear os seus.
4. **O que sobra fica escondido numa aba** (3 não achariam; 3 só por tentativa). P12: "não aceito esconder em aba o que preciso ver todo dia".
5. **A caixinha do tipo começa em "Essencial"** (5): o gasto cai no lugar errado sem aviso.
6. **Letra "Normal" por padrão** (P02, P08): baixa visão precisa achar o botão antes de tudo.
7. **Microfone** (P07, P01): se não aparecer no celular, P07 larga; precisa de um toque a mais em "Lançar".
8. **Casa e negócio no mesmo cartão** (P09, P10): quem mistura não sabe onde anotar nem achou o fiado.

## O que faria abandonar / recomendar

**Abandonar:**
- ver o total errado porque o pago ficou "Pendente" ou o lazer caiu no Essencial ("se o app mentir no total, perco a confiança", P15);
- tela com muita coisa (P01, P08, P11, P16);
- letra que corta mesmo no maior (P02);
- microfone que falha (P01, P07);
- achar que os dados somem ao trocar de celular (dúvida que tomou o grupo, ver abaixo).

**Recomendar:** ninguém recomenda como está.
- **P14**, professora da EJA, indicaria "se melhorassem a tela do mês".
- **P15**, neto que configura o celular da família, só indicaria à tia e à avó se a tela fosse mais simples: "eu não queria ficar de suporte".

## Dinâmica do grupo

- **A nota caiu no grupo**, ao contrário da simulação 2: de 4,56 para 3,81. 11 personas baixaram, nenhuma subiu na Rodada 3.
- **O que puxou para baixo foi uma informação errada.** Tatiana (P12) e Murilo (P13) disseram que não acharam backup nem como exportar, e Heitor (P15), Vilma (P14) e Ailton (P11) disseram que o app não tem senha. **As duas coisas existem**:
  - "Salvar cópia de tudo", a planilha e a cópia automática;
  - o PIN em "Sobre e privacidade".

  Mas não aparecem nas telas do primeiro uso. A dúvida virou certeza no grupo, e 10 personas citaram isso como motivo para baixar a nota (P02, P03, P04, P05, P06, P09, P10, P11, P16 e P08).
- **Zuleide (P02)** foi quem mais ajudou: deu a dica da letra e explicou onde aparece a conta perto de vencer (P06, P07 e P14 citaram).
- **Dúvidas repetidas:**
  - "por que fica Pendente se eu paguei?" (quase todos);
  - "quem pegar meu celular vê?" (P06, P07, P14, P15, P16);
  - "tem como tirar uma cópia?" (P04, P05, P12, P13);
  - "onde fica o fiado?" (P09, P10, P11).
- **Erro de método no grupo:** P04 e P15 escreveram "não pediu conta". Neste tema, a conta já tinha sido criada antes, e eles só reagiram à tela do Início.

## Sinais adversariais (as rejeições, uma por uma)

- **P01, Expedito (lê soletrando, só manda áudio):** nota 1, "não" e "não". Travou na Tela 3: "tem muito botão e muita letra, eu me perdi". Só o microfone o agradou. É o perfil mais típico de quem o app diz querer atender.
- **P08, Ubiratan (mão trêmula, medo de apagar):** nota 3, "só com ajuda". Anotou por "Adicionar gasto", mas quer que o filho deixe tudo pronto. "Sem ele, eu voltava pro caderno, que é meu e ninguém apaga."
- **P16, Núbia (mãe que ajuda o filho):** nota 3. O filho pega o celular e, pelo que o grupo disse, "vê tudo".
- **P11, Ailton (mecânico, mão suja):** nota 3. Anota sozinho, mas não acharia o que sobra e pediria à mulher para "editar, pôr a data, achar o que sobra".
- **P13, Murilo (planilha):** nota 3. Quer uma tabela do mês, exportar e dividir com a esposa.

## Sinal de alerta de viés

- **Tarefa central:** 15 de 16 (94%) anotaram o pão sozinhos. **Passou de 80%.** Pela regra 3 da skill, as personas provavelmente se saíram melhor do que gente real se sairia.
- **Motivos prováveis:**
  - a tela foi descrita em texto, com o exemplo "Ex.: mercado 52,30" bem à vista;
  - a persona não sente a letra pequena, a mão trêmula, a tela trincada nem o dedo grosso: só os descreve;
  - P02 (baixa visão), P08 (mão trêmula) e P11 (mão suja) conseguiram sem dificuldade, o que é otimista.
- **Adesão:** 0 de 16 "usaria: sim"; essa medida não parece simpática demais.
- **Leitura:** o "anotar o pão" deste relatório é o teto, não o número real. Só um teste com gente de verdade dá o número real (ver o fim).

## Limitações do método

- **A tela em texto não reproduz o celular.** Tamanho, contraste, toque e rolagem não existem para a persona. Isso infla a taxa de sucesso, principalmente para baixa visão e mão trêmula.
- **O briefing não mostrava a cópia, a planilha nem o PIN.** Não faziam parte do primeiro uso. O grupo concluiu que não existem. É a terceira simulação seguida em que um recurso existente some para quem usa: na simulação 1, a planilha; na 2, o PIN; agora, os dois. Isso é um achado de produto, não só do método.
- **As telas 3 a 6 foram mandadas numa sequência só,** com a ordem de gravar cada resposta antes de abrir a próxima. P07 abriu a Tela 4 no mesmo passo em que gravou a 3. Disse que gravou antes, mas não dá para conferir.
- **P04 e P15 confundiram o tema** e escreveram que o app "não pediu conta".

## Recomendações

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas | Onde mexer (opcional) |
|---|---|---|---|---|---|---|
| 1 | Orçamentos | **(Corrigida na errata.)** O formulário "Adicionar gasto" começa em "Pago" quando a data é de hoje ou do passado, e em "Pendente" quando é futura ou a conta é fixa. O lançamento rápido já grava "Pago" | mudar | O atrito mais citado; a lista "mente" | 16 | `BudgetModule.jsx` (`onQuickAdd`), `ExpenseForm.jsx` (status inicial) |
| 2 | Orçamentos | **Tipos padrão com nomes concretos**, por exemplo "Contas da casa", "Mercado", "Transporte", "Lazer" e "Guardar". A porcentagem fica opcional, mostrada só como "limite" para quem quiser | mudar | "Essencial 50%" não diz nada para quem usa | 14 | `src/utils/defaultCategories.js`, `FirstMonth.jsx` |
| 3 | Orçamentos | **Tela do mês enxuta:** em cima, o campo de anotar (com microfone) e "Sobra no mês: R$ X"; embaixo, a lista. "Importar extrato", "Dividir" e "Lembretes" vão para um botão "Mais", sempre no mesmo lugar | mudar | 15 de 16 preferem; P01 desistiu pela tela cheia | 15 | `BudgetDetailView.jsx` |
| 4 | Orçamentos | **Um só "Adicionar gasto"** na tela do mês (tirar o do cabeçalho ou os de dentro de cada quadro) | remover | "Dois botões iguais" confundiu P01 | 2 | `BudgetDetailView.jsx`, `ExpenseList.jsx` |
| 5 | Orçamentos | **"Sobra depois de pagar tudo" visível no topo do mês,** não só na aba "Contas e parcelas" | mudar | 3 não achariam; 3 só por tentativa | 6 | `BudgetDetailView.jsx`, `BillsPanel.jsx` (reaproveitar o cálculo) |
| 6 | Orçamentos | **O lançamento rápido diz onde caiu,** com um jeito de trocar ali mesmo: "✓ Anotado: pão · R$ 8,50 · em Mercado (trocar)". Opcional: adivinhar o tipo pela palavra (pão e feira em Mercado; gasolina e moto em Transporte) | mudar | Medo de o lazer cair no Essencial sem perceber | 5 | `QuickAdd.jsx` |
| 7 | Orçamentos | **Uma linha por tipo,** no lugar das três barrinhas: "Gastou R$ 8,50 de R$ 1.000,00 · sobra R$ 991,50", com uma barra só | mudar | "Nove números que eu não olho" | 4 | `ExpenseList.jsx` |
| 8 | Geral | **No primeiro acesso, perguntar o tamanho da letra** com 4 exemplos grandes ("Qual destes você lê melhor?") | adicionar | Baixa visão precisa achar o botão antes de tudo | 2 | `FontSizeToggle.jsx`, primeiro acesso |
| 9 | Geral | **Mostrar no Início, ou depois do primeiro gasto, onde ficam a cópia e a senha:** "Seus lançamentos estão neste celular. Para não perder: ligue a cópia. Para ninguém ver: ligue a senha." Com dois botões | adicionar | O grupo concluiu que não existe backup nem senha; 10 baixaram a nota por isso | 10 | `Home.jsx` ou depois do primeiro lançamento; reaproveitar `PinSettings.jsx` e "Minha conta" |
| 10 | Orçamentos | **Microfone:** depois de ouvir, mostrar "Ouvi: pão 8,50" com um botão grande "Anotar". Onde o microfone não existe, dizer "Este celular não deixa falar aqui; escreva no campo", em vez de sumir | mudar | Quem só fala precisa saber o que fazer | 2 | `QuickAdd.jsx`, `MicButton.jsx` |
| 11 | Geral | **No Início, ajudar quem mistura casa e negócio:** "Vende alguma coisa? Use 'Meu negócio' para vendas e fiado; o resto vai em 'Dinheiro de casa'" | adicionar | P09 e P10 não acharam o fiado nem como separar | 3 | `Home.jsx` |
| 12 | Orçamentos | **"Importar extrato (CSV)" vira "Trazer o extrato do banco"** e vai para o "Mais" da #3 | mudar | "CSV" não diz nada | 3 | `BudgetDetailView.jsx` |

## Comparação com o MiroFish

Não existe pasta de resultados do Budget App em `/home/luan/Documentos/Projetos/MiroFish/`. Sem comparação.

## O que só usuários reais respondem

1. Quantas pessoas de verdade anotam o pão sozinhas, no próprio celular, sem dica? Quanto tempo levam?
2. Quem tem baixa visão, mão trêmula ou mão suja consegue tocar em "Lançar" e na caixinha "Pendente" sem errar?
3. Com "Pago" por padrão, as pessoas lembram de marcar "Pendente" na conta que ainda não pagaram?
4. A tela enxuta (campo, sobra e lista) é de fato mais fácil, ou esconder as abas atrapalha quem usa o mês inteiro?
5. Depois de ver o aviso "ligue a cópia / ligue a senha", as pessoas ligam?

**Plano curto de validação:**
- **Quem testar:**
  - 6 pessoas físicas, sendo 2 que leem pouco, 1 com baixa visão e 1 com celular de tela pequena;
  - 2 MEIs que misturam casa e negócio;
  - 1 professora da EJA, para assistir e anotar onde os alunos travam.
- **Teste 1, cronometrado:** sem dica, no celular da pessoa: "Você comprou pão por R$ 8,50 e já pagou. Anote." Medir se anota, por onde, e se deixa como "Pendente".
- **Teste 2:** "Quanto ainda vai sobrar este mês, depois de pagar as contas?" Medir se acha e quanto tempo leva.
- **Teste 3:** "Seu filho vai pegar o celular. Esconda o que você anotou. Agora: e se o celular quebrar amanhã?" Medir se acha a senha e a cópia sem ajuda.
- **Comparar** a tela atual com um protótipo da tela enxuta (#3), com as mesmas tarefas.
