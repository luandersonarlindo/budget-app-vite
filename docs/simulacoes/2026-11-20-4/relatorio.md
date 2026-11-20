# Simulação de usuários do Budget App — simulação 8: Acessibilidade e inclusão [especulação]

2026-11-20 · 16 personas novas · foco: funciona para baixa visão, pouca leitura, celular simples e sem internet? · modelo das personas: sonnet · branch `docker-local` (app igual ao commit `5b5707e`)

## Resultado: APROVADO (pela regra), com ressalva forte

Condição de parada (texto exato do pré-compromisso):

> "Se metade das personas (idosos, baixa visão, pouca leitura, celular simples, zona rural) não conseguir usar o básico sozinha, REPROVADO."

**Não disparou: 5 de 16 responderam `CONSEGUIU: não` (o limite era 8).** [especulação]

- Não conseguiram: Maria das Dores (74, catarata), Raimundo (68, glaucoma), Josefa (marisqueira, quase não lê), Francisca (71, lê pouco, celular do neto) e Luciana (a filha consegue; a mãe de 79 anos, com catarata, "não passa da primeira tela").
- **Conseguir não virou usar.** Das 11 que conseguiram, nenhuma disse "usaria: sim". No total: 0 sim, 10 talvez, 6 não. Três que conseguiram dizem que não usariam porque só têm internet uma vez por semana ou no WiFi de outra pessoa (Severino, Antônio Gomes) ou por causa do celular velho (Kauã ficou no "talvez", mas com nota 3).
- Nota média de chance de uso em 3 meses: **3,00 → 3,06 → 3,44** (Fase 3 → R2 → R3), a mais baixa desde a simulação 1.
- **Pela regra 4 da skill, as rejeições pesam mais que o placar:** os 5 que não conseguiram são exatamente o perfil que motivou o tema (idosos com vista fraca e pessoas que não leem). Entre os 4 idosos da amostra (01, 02, 11 e a mãe da 15), **nenhum** conseguiu sozinho. A professora de informática estima que só 3 de 10 alunos dela conseguiriam.

## Pré-compromisso

Gravado antes de gerar as personas. Não alterar depois.

### Condição de parada (escolhida pelo usuário)

> "Se metade das personas (idosos, baixa visão, pouca leitura, celular simples, zona rural) não conseguir usar o básico sozinha, REPROVADO."

Definição operacional, fixada agora: "o básico" = abrir o site, criar o primeiro orçamento e lançar um gasto, **sozinha, sem pedir ajuda**. O primeiro uso é revelado em 3 passos (abrir → criar → lançar); antes de cada passo a persona diz o que faria. Ao fim do Passo C ela grava `CONSEGUIU: sim | não`. Se 8 ou mais das 16 responderem "não", o resultado é REPROVADO.

### Espectro e lentes

Personas novas (não são as das simulações 1 a 7), com peso em idosos, zona rural e celular simples.

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física | idosa de 74 anos com catarata, usa óculos e letra grande no celular | Cético |
| 2 | Pessoa física | aposentado de 68 anos, glaucoma, enxerga pouco de um olho | Indiferente |
| 3 | Pessoa física | pessoa cega que usa TalkBack | Power user |
| 4 | Pessoa física | agricultor no Sertão, sinal de internet só perto da igreja | Pragmático |
| 5 | Pessoa física | marisqueira na Zona da Mata, quase não lê, só áudio | Indiferente |
| 6 | Pessoa física | dona de casa com celular de 32 GB cheio e plano pré-pago de 2 GB | Pragmático |
| 7 | Pessoa física | homem de 55 anos com tremor nas mãos (Parkinson inicial) | Cético |
| 8 | Pessoa física | jovem surdo, leitura de português como segunda língua (Libras) | Power user |
| 9 | Pequeno negócio / MEI | feirante de 62 anos que só usa celular de botão e um smartphone emprestado | Cético |
| 10 | Pequeno negócio / MEI | costureira com baixa visão que trabalha em casa | Pragmático |
| 11 | Pessoa física | aposentada que usa o celular do neto | Indiferente |
| 12 | Pessoa física | mulher com dislexia, ensino médio | Pragmático |
| 13 | Quem recomenda | agente de saúde da zona rural | Pragmático |
| 14 | Quem recomenda | professora de informática para a terceira idade | Cético |
| 15 | Pessoa ligada | filha que cuida das finanças da mãe idosa à distância | Power user |
| 16 | Pessoa física | jovem de 19 anos com celular quebrado (tela trincada, 1 GB de RAM) | Indiferente |

Lentes: Cético 4, Pragmático 5, Indiferente 4, Power user 3.

### Método

- Fase 1 igual às anteriores. Fase 2 em três arquivos (abrir, criar, lançar) lidos em sequência, com "o que você faz agora?" antes de cada um. Fase 3: 10 pontos fracos de acesso conferidos no código.
- Saída: `NOTA`, `BLOQUEIO`, `USARIA`, `CONSEGUIU` (gravado no Passo C).
- Limitação: narrado; a persona não usa a tela de verdade. As barreiras sensoriais (catarata, tremor, TalkBack) são simuladas por modelo de linguagem e precisam de teste real.

## Quem conseguiu, por tipo de barreira [especulação]

| Barreira principal | Personas | Conseguiu | Usaria (sim/talvez/não) | Nota F3 → R3 | Motivo principal |
|---|---|---|---|---|---|
| Visão (catarata, glaucoma, cegueira, baixa visão) | 01, 02, 03, 10 | 2 de 4 | 0 / 2 / 2 | 2,75 → 3,75 | letra pequena e cinza-claro; quem conseguiu achou a "lua" (tema escuro) ou usa leitor de tela |
| Leitura e língua (não lê, lê pouco, dislexia, surdo) | 05, 08, 11, 12 | 2 de 4 | 0 / 2 / 2 | 3,00 → 3,75 | tudo é escrito, o site não fala; quem conseguiu usou o microfone ou já lê bem |
| Sinal e aparelho (Sertão, pacote de 2 GB, celular de botão, tela trincada) | 04, 06, 09, 16 | 4 de 4 | 0 / 2 / 2 | 2,50 → 2,50 | **precisa de internet toda vez**; conseguem usar, mas não onde e quando precisam |
| Mãos (tremor) | 07 | 1 de 1 | 0 / 1 / 0 | 4 → 4 | botões pequenos e colados; o microfone salvou |
| Quem recomenda ou cuida de alguém | 13, 14, 15 | 2 de 3 | 0 / 3 / 0 | 3,67 → 3,67 | não indicam sem funcionar offline; a filha quer ver os gastos da mãe de longe |

Leitura: o sinal de internet não impede ninguém de *conseguir* no teste (todos acharam um lugar com sinal), mas é o que mais impede de *usar no dia a dia*. Visão e leitura impedem já no primeiro uso.

## Barreiras (do mais citado ao menos) [especulação]

| # | Barreira | Pesa mais para | Citada por | Onde está no app |
|---|---|---|---|---|
| 1 | **Precisa de internet toda vez que abre** | Severino, Edileuza, Antônio Gomes, Maria José, Kauã (5) | 12 de 16 | sem service worker / PWA (`vite.config.js`, `public/`) |
| 2 | **Letra pequena, cinza-claro no branco, "A A" que só cresce 25% e não diz "Letra grande"** | Maria das Dores, Raimundo, Rosilene, Cláudia (4) | 13 de 16 | `--muted-foreground` em `src/index.css`; `FontSizeToggle.jsx`, `utils/fontSize` |
| 3 | **Ícones sem nome visível** (editar, copiar, apagar, tema, menu); medo de apagar sem querer | Janaína, Antônio Carlos (2) | 14 de 16 | `BudgetList.jsx`, `ThemeToggle.jsx` (têm `title`, mas nada escrito na tela) |
| 4 | **"Salvar" mudo e lançamento sem confirmação** | (ninguém como 1º, mas é o atrito mais repetido no grupo) | 10 de 16 | `BudgetForm.jsx`, `QuickAdd.jsx`, `ExpenseForm.jsx` |
| 5 | **O site não fala; tudo é escrito** | Josefa, Francisca, Aline (valor lido em voz alta) (3) | 9 de 16 | não existe; `QuickAdd.jsx` só ouve, não fala |
| 6 | Palavras difíceis: orçamento, categoria, status, exportar/importar, percentual | — | 11 de 16 | textos em `BudgetForm.jsx`, `BudgetModule.jsx`, `BackupActions.jsx` |
| 7 | Botões pequenos e colados (tremor, dedo dormente, tela trincada); "Salvar" no rodapé que não responde | Antônio Carlos, Kauã | 6 de 16 | tamanhos em `components/ui/button` |
| 8 | Dados presos no celular de outra pessoa (neto, filha) e a família não vê nada | Luciana | 6 de 16 | `localStorage` (sem conta) |
| 9 | Sem Libras nem ajuda com exemplo | Thiago | 1 | não existe |
| 10 | Sem lugar para fiado no orçamento pessoal (o feirante não achou o módulo Negócio) | Antônio Gomes | 1 | `BusinessModule.jsx` existe, mas não aparece para quem entra pelo orçamento |

A coluna "Citada por" é aproximada, contada na leitura das Fases 2 e 3. Como a Fase 3 mostra a lista de pontos fracos para todas as personas, quase todas mencionam quase tudo. A coluna confiável é "Pesa mais para", que é a resposta espontânea a "qual pesa mais?". A coluna "Personas" das recomendações usa a mesma contagem aproximada.

Observação conferida no código: os ícones de editar, copiar e apagar **têm `title`**, que o TalkBack costuma ler como nome do botão. A queixa de Janaína ("botão sem nome, um deles é apagar") pode estar exagerada pela simulação; a queixa visual de quem enxerga pouco continua valendo. Precisa de teste com leitor de tela real.

## A única mudança que cada um pediria (rodada 3)

| Mudança | Quem pediu | Qtd |
|---|---|---|
| **Funcionar sem internet** (abrir e anotar sem sinal, sincronizar depois; leve) | Severino, Edileuza, Antônio Gomes, Maria José, Cláudia, Kauã | 6 |
| **Letra grande de verdade e contraste forte já ao abrir** (escuro ou preto no branco, sem cinza) | Maria das Dores, Raimundo, Rosilene, Francisca | 4 |
| **Falar e ouvir por voz** (lançar só por áudio, ler o valor em voz alta) | Josefa, Aline, Luciana | 3 |
| **Botões grandes, separados e com o nome escrito** | Janaína, Antônio Carlos | 2 |
| **Aviso visível de "Gasto salvo!" e de erro** (com Libras) | Thiago | 1 |

Quase todos combinaram duas ou três coisas na mesma frase; a tabela usa a primeira citada. Contando qualquer menção: aviso de salvo/erro 6, nome nos botões 6, voz 6, letra/contraste 6, sem internet 6.

## Dinâmica do grupo [especulação]

- **O grupo confirmou queixas; quase não mudou opiniões.** A média subiu só 0,44 em três rodadas. Ninguém passou a dizer "sim".
- **A descoberta da "lua" foi a única informação que circulou.** Rosilene (baixa visão) contou que achou o tema escuro; Raimundo (glaucoma) "nem sabia que aquilo era a lua" e subiu de 2 para 4 entre a R1 e a R3. É um sinal de que o tema escuro resolve parte do problema, mas está escondido.
- **O mutirão mudou o humor de quem não conseguiu, não o de quem não tem sinal.** As 4 personas que pediram ajuda são exatamente 4 dos 5 que não conseguiram (Maria das Dores, Raimundo, Josefa, Francisca); todas subiram 1 ponto. Nove ofereceram ajuda. Os dois sem sinal (Severino e Antônio Gomes) recusaram: "o problema num é saber usar, é sem sinal na banca". A própria Cláudia concluiu: "a barreira não é ensino" e previu 6 de 15 usando sozinhos depois, "só onde há sinal".
- **Quase todos os idosos aceitaram ajuda só com um parente do lado** (Edna e Jéssica, Rayane, Lúcia, o neto Gabriel). A dependência de alguém próximo aparece em todos os casos de "não conseguiu".
- **A agente de saúde (Maria José) caiu e voltou**: 4 → 3 ao ver que os idosos dela ficariam de fora; 3 → 4 quando o mutirão ofereceu a chance de "ver uma dona Maria de verdade usando". Ela continua sem indicar até funcionar sem sinal.
- **Luciana continua isolada no problema dela**: ninguém mais precisa ver os gastos de outra pessoa de longe, mas Josefa e Francisca confirmaram que a mãe dela só usaria por áudio.
- **O feirante insistiu no fiado** e reclamou que ninguém falou disso; o módulo Negócio não apareceu no caminho dele.

## Sinais adversariais

- **Maria das Dores (74, catarata, Cético), nota 1 → 3:** "Minha vista não deixa, a letra é miudinha e o cinza some. Tive medo de apertar e perder meu dinheiro." Não toca em link sem a neta olhar antes.
- **Raimundo (68, glaucoma), nota 2 → 4:** "Não sei se lancei o gasto." Só sobe porque alguém do grupo vai guiá-lo.
- **Josefa (marisqueira, quase não lê), nota 1 → 2:** "Abriu uma tela branca, tudo de letra e eu não leio. Cadê o botão de falar?" O site é inacessível para quem não lê, e o microfone não aparece antes do terceiro passo.
- **Francisca (71, celular do neto), nota 1 → 2:** medo de "estragar o aparelho"; e não quer os números dela no celular do neto: "isso é coisa minha".
- **Severino (agricultor, Sertão), nota 2 → 2:** "Só tenho sinal uma vez por semana, na igreja. A caderneta não precisa de sinal."
- **Antônio Gomes (feirante, celular de botão), nota 1 → 1:** "De que adianta anotar no sábado o que vendi na terça?"
- **Maria José (agente de saúde):** "Só indico quando abrir sem sinal." Um canal de recomendação que alcança 150 famílias fica fechado.
- **Luciana (cuida da mãe a 420 km), nota 3:** "Eu só quero ver os gastos dela de longe." Sem conta, o caso de uso dela não existe.

## Sinal de alerta de viés

- Aprovação ("usaria: sim"): **0 de 16 (0%)**. Não há sinal de personas simpáticas demais; o risco aqui é o contrário.
- "Conseguiu" ficou em **11 de 16 (69%)**, mas provavelmente está **inflado**: (a) a persona narra o uso e não enfrenta a tela de verdade; (b) Severino e Antônio Gomes marcaram "sim" mesmo só conseguindo no único lugar com sinal; (c) a professora, que observa idosos de verdade, estima 3 de 10. Com revelação passo a passo (lição da sim. 6), o viés é menor que na simulação 6, mas existe.
- As barreiras sensoriais (catarata, glaucoma, TalkBack, tremor, dislexia, Libras) são imitadas por modelo de linguagem. A direção das queixas é plausível; a intensidade não é confiável.

## Recomendações [especulação]

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas | Onde mexer |
|---|---|---|---|---|---|---|
| 1 | Geral | **Funcionar sem internet depois do primeiro acesso** (PWA com service worker; abrir e lançar sem sinal; "instalar na tela") | adicionar | maior bloqueio de uso diário; condição da agente de saúde para indicar | 12 citam, 6 como a única mudança | `vite.config.js` (`vite-plugin-pwa`), `public/manifest` |
| 2 | Geral | **Contraste forte por padrão**: trocar o cinza-claro de textos importantes por cor escura; testar AA/AAA | mudar | cinza-claro "some" para catarata e glaucoma | 13 | `--muted-foreground` em `src/index.css` |
| 3 | Geral | **"Letra grande" com a palavra escrita, também no celular, e com 2 ou 3 tamanhos** (125%, 150%, 175%) | mudar | 25% é pouco; "A A" não diz o que faz | 10 | `FontSizeToggle.jsx`, `utils/fontSize` |
| 4 | Geral | **Tema com nome**: "Tela escura" em vez de só a lua; considerar abrir no tema do sistema | mudar | a "lua" foi a única dica que circulou no grupo | 5 | `ThemeToggle.jsx` |
| 5 | Orçamentos | **"Salvar" avisa o que faltou** e todo lançamento mostra **"Gasto lançado!"** grande, que o leitor de tela também anuncia (`aria-live`) | mudar | "não sei se lancei"; o atrito mais repetido no grupo | 10 | `BudgetForm.jsx`, `QuickAdd.jsx`, `ExpenseForm.jsx` |
| 6 | Geral | **Texto ao lado dos ícones** (Editar, Copiar, Apagar) e **confirmação antes de apagar**; alvos de toque de 48 px, mais separados | mudar | medo de apagar; tremor e tela trincada | 14 | `BudgetList.jsx`, `ExpenseList.jsx`, `components/ui/button` |
| 7 | Orçamentos | **Ler em voz alta o que foi lançado e o saldo** (Web Speech `speechSynthesis`), com botão "Ouvir" | adicionar | quem não lê ou troca números (dislexia) | 9 | `QuickAdd.jsx` |
| 8 | Orçamentos | **Microfone visível já na primeira tela** e também para criar o orçamento ("salário mil e quinhentos") | mudar | quem não lê não chega ao 3º passo | 5 | `BudgetForm.jsx`, `QuickAdd.jsx` |
| 9 | Geral | **Palavras do dia a dia**: "Meu mês" / "Quanto posso gastar" em vez de "orçamento"; esconder exportar/importar e status em "Mais opções" | mudar | 11 citam; confirma a sim. 6 ("orçamento" confundiu 14) | 11 | textos de `BudgetModule.jsx`, `BudgetForm.jsx`, `BackupActions.jsx` |
| 10 | Geral | **Um vídeo curto (com Libras e legenda) mostrando o primeiro gasto** na tela vazia | adicionar | ajuda com exemplo; serve também para mutirões | 3 | `EmptyState.jsx`, `AboutPage.jsx` |
| 11 | Geral | **Ver os gastos de outra pessoa de longe** (compartilhar ou sincronizar) | adicionar | caso da filha cuidadora; leva à simulação 10 (conta) | 1 forte, 6 citam dados presos | depende da `deploy-server` |
| 12 | Negócio | **Mostrar o fiado / módulo Negócio na primeira tela** para quem vende | mudar | o feirante não achou | 1 | `App.jsx` / navegação |

Prioridade sugerida: 5, 2, 3, 6 e 4 são baratas e atacam o primeiro uso; 1 é a mais cara e a mais citada para o uso diário; 7 e 8 são o que separa quem não lê de usar sozinho.

## Comparação com o MiroFish

Sem execução do MiroFish nesta rodada.

## O que só usuários reais respondem

1. **Teste presencial com 5 idosos** (catarata ou glaucoma) num centro comunitário: quantos criam o orçamento e lançam um gasto sozinhos, e onde travam. A simulação diz 0 de 4; a professora diz 3 de 10.
2. **Teste com leitor de tela real** (TalkBack no Android, VoiceOver no iPhone): os botões com `title` são anunciados com nome? O "Salvar" mudo é percebido?
3. **Contraste medido**: rodar um verificador de contraste (WCAG AA) no tema claro e no escuro antes de mudar as cores.
4. **Sinal de verdade**: em zona rural ou com pacote acabado, a pessoa abriria o site se funcionasse offline, ou o hábito da caderneta pesa mais que o sinal?
5. **Voz**: quem não lê usaria o microfone e a leitura em voz alta, ou só um áudio no WhatsApp serviria (como Josefa e Luciana pedem)?
6. **Mutirão**: um sábado com duplas faz idosos voltarem sozinhos na semana seguinte?
