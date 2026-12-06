# Briefing da simulação — 2026-11-29 (série 2, simulação 4: celular dividido em casa)

**Versão do app:** produção (`main` `0b6f08e`), no Docker local, branch `simulacoes-usuarios`.

**Fonte:** os textos visíveis em:
- `src/components/PinSettings.jsx`, `PinLock.jsx`, `QuickExitButton.jsx` e `AboutPage.jsx`;
- `src/components/auth/OtherAccountScreen.jsx` e `AccountSections.jsx` ("Sair da conta");
- `src/utils/pin.js` (quando o PIN é pedido de novo e para onde vai o "Sair rápido");
- `src/utils/alerts.js` (o texto dos avisos) e `src/utils/calendar.js` (o texto dos lembretes na agenda).

Também pesou a duração da sessão (7 dias, renovada a cada uso).

**Ligação:** é o risco R-09 (alto) de `docs/auditoria-direitos/riscos.md` e o RF-36, e responde à pergunta 6 de "O que validar" (violência patrimonial).

**Método:**
- As telas aparecem **uma por vez**, sempre com uma tarefa e a pergunta "o que você faz?".
- A persona não recebe o roteiro inteiro.
- Se travar, marca "TRAVEI" e segue como se alguém tivesse ajudado.

**Todas as personas já têm a conta e já anotaram gastos.** O tema é quem mais pega o celular.

## Bloco 1 — Problema (Fase 1, sem citar o app)

Em muita casa, o celular não é de uma pessoa só:
- o marido ou a esposa pega para ver mensagem, foto, extrato do banco;
- os filhos pegam para jogo, vídeo, tarefa da escola;
- a mãe usa o celular do filho para o banco, o gov.br, o WhatsApp da família;
- o celular de trabalho fica com a ajudante ou o funcionário.

Às vezes isso é só o costume. Outras vezes é controle: quem pega quer saber quanto a pessoa gasta, quanto ganha por fora, quanto guardou. E o dinheiro guardado em segredo pode ser o que a pessoa tem para sair de uma situação ruim.

Ao mesmo tempo:
- os avisos aparecem na tela bloqueada;
- a agenda mostra os lembretes;
- os aplicativos ficam abertos de um dia para o outro;
- o ícone na tela inicial diz o nome do aplicativo.

## Bloco 2 — As telas, uma por vez (Fase 2)

### Tela 1 — Outra pessoa pega o celular (o PIN vem desligado)

- **Hoje, sem você mexer em nada:** quem pega o celular desbloqueado e toca no ícone "Budget App", ou abre o endereço no navegador, cai direto no app, já dentro da sua conta. A conta fica aberta por 7 dias, e a cada uso conta de novo.
- **A pessoa vê o Início**, "O que você quer anotar?", e o menu com Início, Dinheiro de casa, Meu negócio, Minha conta e Sobre e privacidade.
- **Tocando em "Dinheiro de casa"**, vê o mês, quanto entra, cada gasto com o valor e o que sobra. Em "Meu negócio", vê as vendas, o lucro e quem deve.
- **Nada na tela do Início avisa** que existe um PIN.

**Tarefa:** "Pense em quem pega o seu celular. O que essa pessoa veria aqui? Isso é um problema para você? O que você faria agora, sozinho(a), para impedir?"

### Tela 2 — Ligar o PIN (em "Sobre e privacidade")

No menu, "Sobre e privacidade" abre uma página longa. A seção "Seus dados" começa explicando onde os lançamentos ficam guardados e mostra os botões de cópia. No fim dela, aparece um título pequeno: **"Celular dividido com alguém"**.

- **O que está escrito:**
  - "O PIN só funciona no endereço seguro do site (que começa com https).";
  - o botão **"Pedir um PIN para abrir o site"**;
  - embaixo, em letra pequena: "O PIN impede que outra pessoa abra o site neste celular. Se esquecer o PIN, só dá para voltar limpando os dados do site; por isso, salve uma cópia antes.";
  - uma caixinha: **"Mostrar o botão 'Sair rápido' no topo"**, com o texto "Um toque troca a tela por uma busca da previsão do tempo. Com o PIN ligado, o botão aparece sempre."
- **Ao tocar em "Pedir um PIN para abrir o site"**, aparecem os campos "Novo PIN" e "Repita o PIN" (de 4 a 6 números), com os botões **"Ligar o PIN"** e "Cancelar".
- **Mensagens possíveis:**
  - "O PIN precisa ter de 4 a 6 números.";
  - "Os dois PINs não são iguais.";
  - em verde, "PIN ligado. Ele vai ser pedido sempre que o site for aberto."
- **Com o PIN ligado**, a seção mostra "O PIN está ligado.", o campo "PIN atual" e o botão "Desligar o PIN".

**Tarefa:** "Você quer que ninguém de casa veja seus gastos. Sem ninguém te contar que existe, você chegaria aqui? Por onde? Agora, ligue o PIN: que número você escolheria?"

### Tela 3 — Abrir com o PIN ligado

- **Ao abrir o site** (ou o ícone), aparece uma tela só com um cadeado: **"Digite o PIN"**, o campo "PIN do Budget App", com bolinhas no lugar dos números, e o botão **"Abrir"**.
- **PIN errado:** "PIN errado. Tente de novo." Depois de 5 erros: "PIN errado de novo. Espere 30 segundos para tentar outra vez."
- **Quando o PIN é pedido de novo:** só quando o site é aberto outra vez, isto é, depois de fechar a aba ou o navegador, ou depois do "Sair rápido".
- **Quando o PIN não é pedido:** se você só sair para o WhatsApp e voltar, com a aba aberta, o app continua destravado.
- **No topo de todas as telas** aparece o botão **"Sair rápido"**.

**Tarefa:** "Seu marido/esposa/filho(a) pega o celular e tenta abrir. O que ele(a) vê? E se ele(a) pedir: 'qual é o PIN?'. E se você esqueceu o app aberto e foi ao banheiro?"

### Tela 4 — "Sair rápido"

- **Um toque em "Sair rápido"** troca a tela, na hora, por uma busca do Google: "previsão do tempo".
- **O app fica trancado:** para voltar, só com o PIN.
- **O botão "voltar" do navegador** não volta para o app.

**Tarefa:** "Você está anotando um gasto e alguém chega perto. O que você faz? O 'Sair rápido' resolve? Onde ele está na tela? Quem chega vai estranhar a previsão do tempo?"

### Tela 5 — O que fica fora do app

Mesmo com o PIN ligado:
- **Os avisos no celular** (para quem ligou "avisar das contas", só no Chrome do Android) aparecem na tela bloqueada, com texto como:
  - "Conta vencendo: Aluguel — R$ 650,00, vence em 10/12. Se já pagou, marque como paga no Budget App.";
  - "Você tem R$ 340,00 a receber — 3 vendas fiado.";
- **Os lembretes na agenda** (para quem usou os botões de lembrete) aparecem na agenda do celular como "Anotar os gastos da semana" (todo domingo, às 19h) e "Vence hoje: Aluguel".
- **O ícone "Budget App"** fica na tela inicial, para quem o instalou.
- **O histórico do navegador** mostra que o site foi aberto.
- **O resumo da semana mandado pelo WhatsApp** fica na conversa.

**Tarefa:** "Quem pega o seu celular veria alguma dessas coisas? Qual delas é a pior para você?"

### Tela 6 — Outra conta e "Sair da conta"

- **Em "Minha conta"** há o botão "Sair da conta" e o link "Celular de outra pessoa?", que abre: "Se este aparelho não é seu, saia e apague os lançamentos daqui. Com a cópia automática ligada, eles continuam na sua conta e voltam quando você entrar no seu aparelho." Embaixo, o botão vermelho "Sair e apagar os lançamentos deste aparelho".
- **Se outra pessoa entrar com a conta dela no mesmo celular**, o app não mostra os seus lançamentos. Aparece: "Este aparelho tem lançamentos de outra conta. Você entrou como (e-mail dela). Os lançamentos guardados aqui são de outra pessoa ou de outra conta sua, e não aparecem para proteger quem é dono deles." Ela pode:
  - "Sair e entrar com a outra conta"; ou
  - apagar os lançamentos deste aparelho, digitando APAGAR (se você não tinha a cópia automática ligada, eles se perdem).

**Tarefa:** "Você usa o celular do seu filho para anotar. Quando termina, o que faz? E se o seu marido criar a conta dele no seu celular, o que acontece com os seus lançamentos?"

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

Conferidos com o código em 2026-11-29:

- **O PIN vem desligado** e só se acha no fim de "Sobre e privacidade". Nenhuma tela do caminho comum avisa que ele existe.
- **O PIN tranca a tela, não os dados.** Quem souber mexer no navegador (ou levar o celular a alguém que saiba) consegue ver o que está guardado nele.
- **Depois de destravado, o PIN só volta** quando a aba ou o navegador é fechado, ou no "Sair rápido". Trocar de aplicativo e voltar não tranca.
- **Esquecer o PIN** obriga a limpar os dados do site. Sem a cópia, perde tudo.
- **Não há digital nem rosto** para abrir; só o número.
- **O PIN é deste celular.** Em outro aparelho, quem souber a sua senha ou tiver acesso ao seu Google entra na sua conta.
- **Os avisos mostram o nome e o valor** da conta na tela bloqueada. Os lembretes aparecem na agenda.
- **O ícone "Budget App"** e o histórico do navegador mostram que o app existe e foi usado.
- **O "Sair rápido" só aparece** se o PIN estiver ligado ou se a caixinha for marcada.
- **O Budget App não tem orientação nem contato de ajuda** para quem vive controle ou violência dentro de casa (por exemplo, o Ligue 180).
