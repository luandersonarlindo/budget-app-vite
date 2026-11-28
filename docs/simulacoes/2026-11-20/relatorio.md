# Simulação de usuários do Budget App — simulação 5: Confiança e dados [especulação]

2026-11-20 · 16 personas novas · foco: o que faz alguém confiar dados financeiros a um site · modelo das personas: sonnet · branch `docker-local` (app igual ao commit `5b5707e`)

## Resultado: APROVADO (por uma pessoa)

Condição de parada (texto exato do pré-compromisso):

> "Se metade das personas disser que não confiaria seus dados ao site mesmo depois de ver tudo, REPROVADO."

**Não disparou: 7 das 16 responderam `CONFIA: não` (o limite era 8).** Ninguém mudou de resposta nas três rodadas do grupo. [especulação]

| Confia? | Quantas | Quem |
|---|---|---|
| não | 7 | Maria das Dores (aposentada, caiu em golpe), Severino (aposentado), Edvaldo (MEI, medo da Receita), Ana Cláudia (servidora, app pago), Luciana (marido controlador), José Wellington (mercadinho), Marcos Antônio (contador) |
| talvez | 7 | Rafael (LGPD), Cláudio (endividado), Jéssica (motorista), Thiago (TI), Aparecida (dona de casa), Camila (educadora), Rosângela (CRAS) |
| sim | 2 | Beatriz (estudante), Fabrício (cuida do celular dos pais) |

**Ressalvas que não mudam o resultado, mas pesam:**
- Os 2 "sim" são indiferentes ("não tem golpe, só não é pra mim"); confiar não virou uso. Usaria: 1 sim (Jéssica), 9 talvez, 6 não. Nota média 2,62.
- **Os 3 que recomendam (educadora, contador, assistente social) não indicariam o site** a seguidores, clientes ou famílias do CRAS, nem a educadora que postou o link ("ainda não indiquei pra ninguém").
- Os "talvez" são quase todos "talvez com gasto de mentira": testariam com dado fictício, não com o dinheiro real.

## Pré-compromisso

Gravado antes de gerar as personas. Não alterar depois.

### Condição de parada (escolhida pelo usuário)

> "Se metade das personas disser que não confiaria seus dados ao site mesmo depois de ver tudo, REPROVADO."

Definição operacional, fixada agora: ao fim da Fase 3 (depois de ver produto, página "Sobre e privacidade" e pontos fracos), cada persona responde `CONFIA: sim | talvez | não` à pergunta "Você confiaria os dados do seu dinheiro a este site?". Se 8 ou mais das 16 responderem "não", o resultado é REPROVADO.

### Espectro e lentes

Personas novas (não são as das simulações 1 a 4), com peso em céticos, idosos e quem recomenda.

| # | Segmento | Variação | Lente |
|---|---|---|---|
| 1 | Pessoa física | idosa aposentada que já caiu em golpe pelo WhatsApp | Cético |
| 2 | Pessoa física | aposentado que usa o app do banco só com ajuda do neto | Cético |
| 3 | Pessoa física | jovem CLT organizado, lê termos e se preocupa com LGPD | Power user |
| 4 | Pessoa física | endividado que recebe ligação de cobrança e oferta de empréstimo (acha que vazaram seus dados) | Cético |
| 5 | Pessoa física | motorista de app com renda variável | Pragmático |
| 6 | Pequeno negócio / MEI | MEI com medo de a Receita ver o que ele anota | Cético |
| 7 | Já usa outra ferramenta | servidora pública que paga um app de finanças conhecido | Power user |
| 8 | Já usa outra ferramenta | técnico de TI que lê o código no GitHub antes de usar | Power user |
| 9 | Pessoa física | mulher que divide o celular/conta com marido controlador; quer anotar sem ele ver | Cético |
| 10 | Pessoa física | estudante universitária que não vê problema a resolver | Indiferente |
| 11 | Pessoa física | dona de casa que divide um celular com a família | Indiferente |
| 12 | Pequeno negócio / MEI | comerciante que só confia em banco grande e app de loja | Pragmático |
| 13 | Quem recomenda | educadora financeira com perfil no Instagram | Pragmático |
| 14 | Quem recomenda | contador que atende MEIs e pessoas físicas (imposto de renda) | Cético |
| 15 | Quem recomenda | assistente social do CRAS que orienta famílias endividadas | Pragmático |
| 16 | Pessoa ligada | filho que cuida do celular e das senhas dos pais idosos | Indiferente |

Lentes: Cético 6, Power user 3, Pragmático 4, Indiferente 3. **Desvio declarado da skill:** a skill pede no mínimo 3 por lente e uma distribuição por segmento; aqui o Cético tem peso maior porque o tema é confiança, e o segmento pessoa física tem 9.

### Método

- App igual ao das simulações 2 a 4. Blocos 1 e 2 reaproveitados; no Bloco 2 entrou o texto literal da página Sobre. Bloco 3 com 4 pontos fracos novos de confiança (13 a 16).
- Perguntas da Fase 2 voltadas a confiança: o que faz confiar ou desconfiar, página Sobre, projeto de uma pessoa, código aberto, dados só no aparelho, cópia pelo WhatsApp.
- Saída da Fase 3: `NOTA`, `BLOQUEIO`, `USARIA` e `CONFIA`.

## Adesão e confiança por segmento [especulação]

| Segmento | Personas | Nota média | Confia (sim/talvez/não) | Motivo principal |
|---|---|---|---|---|
| Pessoa física | 9 | 2,67 | 1 / 5 / 3 | não conhece o dono; idosos dependem de neto; sem senha |
| Pequeno negócio / MEI | 2 | 2,0 | 0 / 0 / 2 | sem CNPJ nem suporte; medo de a Receita ver |
| Já usa outra ferramenta | 2 | 2,0 | 0 / 1 / 1 | app pago e GnuCash já resolvem; sem empresa por trás |
| Quem recomenda | 3 | 2,67 | 0 / 2 / 1 | nenhum indicaria; pedem instituição, CNPJ, cópia com senha |
| Pessoa ligada (filho que cuida dos pais) | 1 | 3,0 | 1 / 0 / 0 | confia, mas não precisa |

## O que gera e o que tira confiança [especulação]

**Gera confiança (citado por quase todos)**
- **Não pede cadastro, CPF, senha nem dado do banco.** "É o que golpista pede" (Fabrício). Para Cláudio, cujos dados foram vendidos, foi o ponto mais forte.
- Sem propaganda e sem oferta de empréstimo.
- Nome do autor e e-mail na página Sobre: ajuda pouco ("parece honesto", Ana Cláudia), mas não basta.
- Código aberto: só tem valor para o Thiago (TI) e, por tabela, para quem confia no Thiago.

**Tira confiança**

| Motivo | Quem citou |
|---|---|
| Projeto de uma pessoa só: sem CNPJ, empresa, suporte, "a quem cobrar" | Ana Cláudia, José Wellington, Marcos, Rosângela, Maria das Dores, Severino, Camila, Jéssica (8) |
| Cópia de segurança sem senha | Thiago, Marcos, Rafael, Cláudio, Edvaldo, Camila, Rosângela, Ana Cláudia (8) |
| Site sem senha (quem pega o celular vê tudo) | Luciana, Edvaldo, Ana Cláudia (3) |
| Perder tudo ao limpar ou trocar o celular | Aparecida, Fabrício, Jéssica, Cláudio, Beatriz (5) |
| Sem política de privacidade formal, sem botão "apagar tudo" | Rafael, Ana Cláudia, Camila (3) |
| Ninguém conferiu o código; "promessa não é prova" | Thiago, Rosângela, Ana Cláudia (3) |
| Medo de a Receita ver (relatório MEI) | Edvaldo (1) |

**Fato conferido no código (2026-11-20):** o site não faz nenhuma chamada para fora; as únicas URLs externas são o link do GitHub na página Sobre e o `wa.me` do botão "Cobrar", que só abre quando a pessoa toca. Isso responde à pergunta do Rafael e do Thiago, mas **nenhuma persona tinha como saber**: o site não mostra isso de forma verificável.

## Dinâmica do grupo [especulação]

- **Ninguém mudou de nota nem de confiança em três rodadas.** O grupo reforçou posições; não convenceu ninguém.
- **Confiança emprestada:** Thiago (TI) virou fiador sem ter conferido. Cláudio leu "o código tá aberto, dá pra conferir" como "não manda nada pra fora". Na rodada 3 o próprio Thiago corrigiu: "Promessa não é prova. Eu não garanti que não sai nada." Foi o mais citado como influência (6).
- **O contador decidiu os pequenos negócios:** "pro seu churrasquinho eu não botava" (para Edvaldo); José Wellington: "o contador nem indica pra cliente, isso pesa". 4 citações.
- **Conselho contraditório sobre a cópia:** Camila disse "salva no Drive"; Thiago, "Drive não, nem zap"; Jéssica e Wellington mandam para o próprio WhatsApp ou a família. Rosângela fechou: "isso mostra que não tá claro pra quem não entende". O site não diz onde guardar.
- **"Gasto de mentira" virou o consenso** dos que testariam: Rosângela, Marcos, Camila, Rafael, Ana Cláudia, Severino, Maria das Dores.
- **Luciana ficou em silêncio nas três rodadas.** O medo dela (alguém da casa ver) não é o medo do grupo (golpe, vazamento), e ninguém tocou nele.

## Sinais adversariais

1. **Maria das Dores (71, caiu em golpe de R$ 1.100):** "Eu não clico em link de ninguém." Só com a neta olhando.
2. **Severino (68):** "Não toco em site que eu não conheço o dono." O neto decide.
3. **Luciana (marido controlador):** o site não tem senha; o marido desbloqueia o celular e vê tudo, e não há como sair rápido da tela. Nenhuma mudança de texto resolve isso.
4. **Edvaldo (MEI):** "o fisco olha tudo"; o relatório do MEI assusta; só com contador garantindo.
5. **Ana Cláudia (servidora):** "Confiança é ter a quem cobrar." Fica no app pago.
6. **José Wellington (mercadinho):** "Só confio no que sei onde mora."
7. **Marcos Antônio (contador):** "Cliente meu eu não indico." Sem CNPJ e cópia sem senha.
8. **Os 3 recomendadores não indicariam.** Para um site que depende de boca a boca, isso é o sinal mais forte da simulação.

## Sinal de alerta de viés

- **"Confia sim": 12,5% (2 de 16). "Usaria sim": 6% (1).** O alerta de simpatia (> 80%) não se aplica.
- **Resultado no limite:** 7 de 8. Uma persona a mais com perfil cético reprovaria; o espectro tinha 6 céticos de propósito.
- **Grupo congelado:** zero mudanças em três rodadas é incomum (nas simulações 1 a 4 houve de 2 a 6 mudanças). Pode ser efeito do tema (confiança muda devagar) ou das personas repetindo a própria entrevista.
- **Pergunta direta sobre senha na Fase 3** pode ter amplificado o tema "cópia sem senha" (8 citações).
- **Persona 07** mandou a saída fora do formato ("BLOCKEIO_PLACEHOLDER"), mesmo erro da simulação 3; reenviado e corrigido, coerente com a transcrição.

## Recomendações [especulação]

| # | Módulo | Mudança sugerida | Tipo | Motivo | Personas | Onde mexer (opcional) |
|---|---|---|---|---|---|---|
| 1 | Geral | Cópia de segurança com senha opcional (arquivo criptografado; sem a senha, não abre) | adicionar | 8 citações; destrava a dúvida "onde guardar" | 8 | `utils/backup.js`, `BackupActions.jsx` (Web Crypto, AES-GCM + PBKDF2) |
| 2 | Geral | Uma regra só, escrita no site, de onde guardar a cópia (ex.: "guarde no seu celular ou no seu Drive; com senha, pode mandar pro seu WhatsApp") | mudar | conselho contraditório no grupo | 6 | `AboutPage.jsx`, `BackupBanner.jsx` |
| 3 | Geral | Senha/PIN opcional para abrir o site + botão "sair rápido" que troca para uma tela neutra | adicionar | Luciana, Edvaldo, Ana Cláudia | 3 | novo `LockScreen.jsx`, `App.jsx` |
| 4 | Geral | Página "Como conferir que nada sai do seu celular": passo a passo (modo avião funciona depois de aberto; lista de endereços externos = só WhatsApp ao cobrar) | adicionar | "promessa não é prova"; Cláudio confundiu código aberto com garantia | 4 | `AboutPage.jsx` |
| 5 | Geral | Política de privacidade e termos de uso curtos, em linguagem simples, + botão "Apagar todos os meus dados" | adicionar | Rafael, Ana Cláudia, Camila | 3 | `AboutPage.jsx`, `utils/backup.js` |
| 6 | Geral | Modo "testar com exemplo": abre com dados fictícios e um botão "começar de verdade" | adicionar | consenso "gasto de mentira" | 7 | novo `utils/sampleData.js` |
| 7 | Negócio | Texto junto do relatório do ano: "este site não envia nada à Receita; o arquivo só existe se você baixar" | mudar | Edvaldo; Daiane e Valdemir na simulação 4 | 1 (+3 da sim. 4) | `AnnualReport.jsx` |
| 8 | Geral | Respaldo de terceiros: parceria com CRAS/universidade/Sebrae ou revisão do código por alguém de fora, citada na página Sobre | adicionar | 3 recomendadores; idosos | 5 | fora do código |
| 9 | Geral | Responsável formal (MEI/CNPJ do autor), canal de suporte e app na loja (PWA instalável / Play Store via TWA) | adicionar | "a quem cobrar" | 8 | decisão de projeto; `deploy-server` |

Ordem sugerida: **#1 e #2** juntas (a cópia com senha resolve a contradição do grupo). **#3** é pequena e atende o caso mais grave (Luciana). **#4, #5 e #7** são só texto e página. **#6** ajuda confiança e primeiro uso (tema da simulação 6). **#8 e #9** não são código e dependem do autor.

## Comparação com o MiroFish

Não existe resultado do Budget App em `/home/luan/Documentos/Projetos/MiroFish/`. Sem comparação.

## O que só usuários reais respondem

**Perguntas abertas:**
1. Pessoas idosas aceitam um site se o neto montar, ou o neto vira o usuário?
2. Uma cópia com senha é usada, ou a pessoa esquece a senha e perde tudo do mesmo jeito?
3. Quem tem alguém controlando o celular usaria uma senha no site, ou a própria senha levanta suspeita?
4. Que respaldo pesa mais: CNPJ, instituição pública, reportagem ou indicação de alguém conhecido?
5. Uma página "como conferir" muda a confiança de quem não é de TI?

**Plano curto de validação:**
- **Quem entrevistar:** 2 idosos (com e sem ajuda da família), 2 pessoas que já caíram em golpe, 1 MEI informal, 1 assistente social ou agente comunitário, 1 contador.
- **5 perguntas:**
  1. "O que um site precisa mostrar pra você anotar seu dinheiro nele?"
  2. "Você já deixou de usar um app por medo? Qual, e por quê?"
  3. "Se este site pedisse uma senha só para abrir, você usaria? Esqueceria?"
  4. "Onde você guardaria a cópia dos seus dados?"
  5. "Quem teria que indicar este site pra você confiar?"
- **Teste de usabilidade** (no celular da pessoa, cronometrado):
  1. "Ache no site quem fez e o que acontece com seus dados." Pedir para explicar com as próprias palavras.
  2. "Salve uma cópia dos seus dados." Observar onde a pessoa manda o arquivo.
  3. (com #3 implementada) "Coloque uma senha e saia rápido do site."
