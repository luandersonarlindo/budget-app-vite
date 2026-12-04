# Briefing da simulação — 2026-11-29 (série 2, simulação 2: entrar e criar a conta)

**Versão do app:** produção (`main` `0b6f08e`), no Docker local, branch `simulacoes-usuarios`.

**Fonte:** textos visíveis em `src/components/showcase/Showcase.jsx`, `src/components/auth/LoginPage.jsx` e `AuthForms.jsx`, e nos e-mails de `server/mail.js`. Também a duração da sessão (Better Auth, 7 dias, renovada a cada uso) e `src/utils/sessionCache.js` (sem internet, abre por 30 dias para quem já entrou). A vitrine, a tela de entrar e o app foram percorridos no navegador entre 28 e 29/11.

**Método (lição da simulação 6 da série 1):** as telas são reveladas **uma por vez**, sempre com a pergunta "onde você toca?". As personas não recebem o roteiro inteiro. Se uma persona desiste numa tela, marca "DESISTI" e responde às seguintes como se alguém de casa tivesse feito por ela.

## Bloco 1 — Problema (Fase 1, sem citar o app)

Para usar qualquer aplicativo hoje, quase sempre pedem uma conta:
- "Entrar com o Google", com a senha do Gmail; muita gente não sabe a própria senha, porque foi o filho, o sobrinho ou a loja do celular que criou;
- e-mail e senha, com um link de confirmação no e-mail que às vezes cai no spam ou expira;
- código por SMS ou WhatsApp, que muita gente tem medo de passar adiante por causa de golpe ("me passa o código que chegou aí");
- depois de um tempo, a senha esquecida e o "Esqueci a senha", que manda outro e-mail.

Ao mesmo tempo, há golpes de link falso, de falso suporte do banco e de "atualize seu cadastro". E muita gente divide o celular com a família, ou tem um aparelho com a memória cheia, o e-mail cheio de propaganda e a internet acabando no meio do mês.

## Bloco 2 — As telas, uma por vez (Fase 2)

### Tela 1 — A vitrine (o link que alguém mandou)

No celular, ao abrir budget-app-vite-chi.vercel.app:
- Em cima: "Budget App" e um botão "Entrar".
- Um selo: "Dinheiro de casa e do seu negócio".
- Título grande: **"Saiba quanto sobra no fim do mês."**
- Texto: "Anote um gasto em segundos, falando ou digitando. Só pede e-mail ou Google, sem CPF, e funciona até sem internet. Seus lançamentos ficam no seu celular."
- Um botão verde grande: **"Criar conta grátis →"**.
- Mais abaixo, rolando: desenhos, os recursos (avisa das contas, fiado, relatório do ano…), "Como funciona" em 3 passos, "Para quem" e "Privacidade", com o aviso "Grátis, sem propaganda e sem venda de dados. O código é aberto no GitHub."
- **Não há** botão de "experimentar sem conta" nem um exemplo pronto para mexer.

### Tela 2 — Criar conta (depois de tocar em "Criar conta grátis")

Título **"Criar conta"** e o texto: "Entre com o Google ou com e-mail e senha. Não pedimos CPF nem dados do banco. Com a conta, você pode ligar a cópia automática e ver o mesmo conteúdo no celular e no computador."

De cima para baixo:
1. Botão **"Criar com o Google"**, com a frase "Ao continuar com o Google, você declara ter 18 anos ou mais e aceita os Termos e a Privacidade".
2. Campo **"Seu nome"** ("Como quer ser chamado nos e-mails.").
3. Campo **"E-mail"**.
4. Campo **"Senha"** ("Pelo menos 8 letras ou números.").
5. Caixinha para marcar: **"Tenho 18 anos ou mais e aceito os Termos e a Política de Privacidade"**, com os links "Termos de Uso" e "Política de Privacidade" (abrem em outra aba).
6. "Você pode baixar tudo o que a conta guarda e apagar a conta quando quiser, em 'Minha conta'."
7. Botão **"Criar conta"** e, embaixo, o link "Já tenho conta: entrar".
8. No pé da tela: "O Budget App nunca pede código, senha ou PIN por telefone ou WhatsApp."

Se tocar em "Criar conta" sem marcar a caixinha, aparece: "Para criar a conta, marque que tem 18 anos ou mais e aceita os Termos e a Privacidade." Se não tiver internet: "Sem internet agora. Para entrar ou criar a conta, conecte-se."

### Tela 3 — Depois de tocar (dois caminhos)

**Caminho A, Google:** abre a tela do próprio Google, "Escolha uma conta" (ou pede o e-mail e a senha do Gmail, se o celular não estiver conectado), e depois "O Budget App quer acessar sua Conta do Google: nome, e-mail e foto do perfil", com "Continuar". Em seguida, volta para o app já dentro da conta.

**Caminho B, e-mail e senha:** aparece a mensagem "Mandamos um link para *seu e-mail*. Abra o e-mail e toque em 'Confirmar meu e-mail' (veja também o spam). O link vale por 1 hora." O e-mail chega com:
- assunto **"Confirme seu e-mail no Budget App"**;
- "Olá, *nome*! Falta só um passo para usar sua conta: confirme que este e-mail é seu.";
- botão **"Confirmar meu e-mail"**;
- "O link vale por 1 hora. Se não foi você que criou a conta, ignore este e-mail.";
- no fim: "O Budget App nunca pede código, senha ou PIN por telefone ou WhatsApp."

Ao tocar no botão, o app abre: "E-mail confirmado. Sua conta está pronta." Depois chega um segundo e-mail, "Boas-vindas ao Budget App". Se tentar entrar antes de confirmar, aparece o aviso e o botão "Mandar o link de confirmação de novo".

**Os dois caminhos chegam ao app:** o Início, com "O que você quer anotar?" e os cartões "Meu dinheiro de casa" e "Meu negócio / vendas".

### Tela 4 — Voltar outro dia

- **No mesmo celular, dentro de uma semana:** o app abre direto, já dentro da conta. Se ficar mais de uma semana sem abrir, pede para entrar de novo.
- **Sem internet:** abre normalmente para quem já entrou ali nos últimos 30 dias.
- **Esqueceu a senha (caminho B):** na tela "Entrar" há o link **"Esqueci a senha"**, que pede o "E-mail da conta" e manda um link que vale por 1 hora para definir uma senha nova ("Nova senha" e "Repita a nova senha"). Quem entrou pelo Google entra de novo pelo Google.
- **Celular novo:** é preciso entrar de novo, pelo Google ou com o e-mail e a senha.

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

- Não dá para experimentar sem conta; não há exemplo pronto.
- Não existe entrada por código no e-mail ou no WhatsApp, sem senha: é o Google ou o e-mail com senha e link.
- O link de confirmação vale só 1 hora e pode cair no spam.
- Pelo Google, a tela do Google pede para dar ao Budget App acesso ao nome, ao e-mail e à foto.
- Quem esquece a senha depende do e-mail para trocá-la.
- Depois de uma semana sem abrir, pede para entrar de novo.
- O endereço é "vercel.app", não um ".com.br".
- O app é feito por uma pessoa só (Luanderson Arlindo, de Lagoa de Itaenga-PE), sem revisão de segurança feita por alguém de fora; o suporte é só por e-mail.
- No celular dividido, quem pegar o aparelho com a conta aberta vê tudo, a não ser que a dona ligue o PIN em "Sobre e privacidade".
- Uma vez dentro, a conta serve para guardar a cópia trancada e usar em outro aparelho, mas a cópia automática precisa ser ligada à parte, em "Minha conta".
