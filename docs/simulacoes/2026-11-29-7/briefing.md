# Briefing da simulação — 2026-11-30 (série 2, simulação 7: confiança sem revisão externa)

**Versão do app:** produção (`main` `0b6f08e`), no Docker local, branch `simulacoes-usuarios`.

**Fonte, conferida no código e nos documentos:**
- `src/components/showcase/Showcase.jsx`: a seção "Privacidade" e o rodapé;
- `src/components/AboutPage.jsx`: "Sobre e privacidade";
- `src/components/legal/PrivacyPage.jsx` e `TermsPage.jsx`;
- `src/utils/company.js`: o responsável;
- `docs/auditoria-direitos/auditoria.md` e `relatorios/2026-11-28-ciclo-1.md`: a auditoria interna.

**Fato importante, conferido:** a auditoria interna está publicada no repositório do GitHub, na pasta `docs/auditoria-direitos`. **O app não tem link para ela:** a vitrine e o "Sobre" falam do código aberto, não da auditoria.

**Método:**
- As telas aparecem **uma por vez**, cada uma com a pergunta "isso te dá confiança? Por quê?".
- Cada persona grava a resposta de uma tela antes de abrir a seguinte.

## Bloco 1 — Problema (Fase 1, sem citar o app)

Para confiar o seu dinheiro a um aplicativo, as pessoas olham coisas diferentes:
- se é de banco ou de empresa conhecida;
- se tem CNPJ, telefone, endereço;
- se aparece na loja do Google ou da Apple, com estrelas;
- se alguém conhecido usa e indica;
- se já ouviu falar de vazamento ou golpe com ele.

Ao mesmo tempo, muitos aplicativos de empresa grande vendem dados, mostram propaganda, oferecem empréstimo e mudam as regras. E aplicativo pequeno, feito por uma pessoa, pode sumir de um dia para o outro.

## Bloco 2 — As telas, uma por vez (Fase 2)

### Tela 1 — O que a vitrine diz sobre confiança

No fim da vitrine (o link que alguém mandou), a seção **"Privacidade — Seus dados são seus"**:
- "Só pede e-mail ou Google para entrar. Sem CPF e sem dados do banco.";
- "Seus lançamentos ficam no seu aparelho. Na cópia automática, eles saem trancados com uma chave que só os seus aparelhos têm: nem quem cuida do servidor consegue ler.";
- "Grátis, sem propaganda e sem venda de dados. O código é aberto no GitHub.";
- em destaque: "**Cuidado com golpes:** o Budget App nunca liga, nunca manda mensagem no WhatsApp e nunca pede código, senha, PIN ou dados do banco."

**No rodapé**, em letra pequena: "Budget App · projeto pessoal de estudo de Luanderson Arlindo", e os links "Termos" e "Privacidade".

**O endereço** é budget-app-vite-chi.vercel.app. **Não há** CNPJ, telefone, endereço, foto do responsável, número de usuários nem avaliações.

**Pergunta:** "Só com isso, você confiaria seu dinheiro (o que ganha, o que gasta, o que deve) a esse app? O que te dá confiança e o que tira?"

### Tela 2 — "Sobre e privacidade" (dentro do app)

- **"Quem fez":** "Feito por **Luanderson Arlindo**, como projeto pessoal de estudo. É gratuito, não tem propaganda e não oferece empréstimo nem crédito." E: "O código é aberto e pode ser conferido por qualquer pessoa no GitHub." (link)
- **"Seus dados":**
  - "Para entrar, pedimos só o e-mail (ou a conta Google). Não pedimos CPF nem dados do banco. Tudo o que você lança fica guardado neste aparelho. O servidor guarda só o seu nome, e-mail e a sessão de entrada.";
  - "Se você ligar a cópia automática (em 'Minha conta'), seus lançamentos sobem trancados no seu aparelho, com uma chave que só os seus aparelhos e o seu código de recuperação abrem. Nem quem cuida do servidor consegue ler. Se perder todos os aparelhos e o código, a cópia não tem como ser aberta."
- **"Cuidado com golpes":** "Não temos atendimento por telefone. Se alguém disser que é do Budget App e pedir qualquer código ou dinheiro, é golpe."
- **"Contato":**
  - "Responsável pelos dados (DPO): Luanderson Arlindo de Oliveira (Lagoa de Itaenga, Pernambuco)", com um e-mail do Gmail;
  - "Achou um erro ou tem uma sugestão? Abra um pedido em github.com/…/issues."

**Pergunta:** "Saber quem fez, de onde é e que o código é aberto muda alguma coisa? Você abriria o GitHub? Saberia o que fazer lá?"

### Tela 3 — Política de Privacidade e Termos de Uso (resumo do que dizem)

- **Privacidade, em linguagem simples, com itens numerados:**
  - quem é o responsável;
  - o que fica só no aparelho;
  - o que o servidor guarda (conta, sessões, proteção contra abuso, registro de segurança);
  - a cópia trancada (AES-GCM);
  - **com quem compartilha:** a Vercel (hospedagem; os pedidos podem passar por servidores fora do Brasil), o Neon (banco, em São Paulo) e o Google (entrar com o Google e enviar os e-mails);
  - **os seus direitos:** baixar tudo, corrigir, apagar a conta na hora, reclamar à ANPD.
- **Termos:**
  - "É um projeto pessoal, sem propaganda e sem venda de dados";
  - por ser gratuito, "pode ficar fora do ar às vezes ou mudar";
  - "**Se um dia o projeto for encerrado, avisamos com pelo menos 60 dias e mantemos a opção de baixar tudo até o fim.**"
- **No topo da Privacidade (no código, não na tela):** a observação de que foi revisada pelo próprio responsável e de que se recomenda revisão jurídica antes de abrir ao público em escala.

**Pergunta:** "Você leria isso? O que te deixa tranquilo e o que te preocupa? E a promessa dos 60 dias?"

### Tela 4 — A auditoria interna (que fica no GitHub, sem link no app)

Quem abrir o GitHub e procurar a pasta `docs/auditoria-direitos` encontra:
- **um plano de auditoria interna** que diz, logo no começo: "Uma pessoa só desenvolve o projeto. Auditar o próprio trabalho é ameaça de autorrevisão." E que a auditoria é "autoverificação de 1ª linha, não de 3ª linha";
- **um relatório do ciclo 1 (28/11/2026)**, com uma tabela de verificações feitas por comandos:
  - o cadastro recusa quem não aceita os termos;
  - as rotas pedem login;
  - os cabeçalhos de segurança estão presentes;
  - a cópia no banco é ilegível;
  - há 0 vulnerabilidades nas dependências;
  - o backup diário existe.
- **O resultado:** "7 de 8 conformes; o backup foi corrigido no dia seguinte, ficando 8 de 8."
- **A frase sobre revisão de fora:** "Revisão de 2ª ou 3ª parte (jurídica e de segurança): não é condição para publicar." Ela passa a ser exigida só se houver certificação, incidente relevante ou se o app passar a cobrar ou a compartilhar dados entre pessoas.
- **O estilo:** escrito em linguagem técnica (comandos, siglas como CSP, HSTS, SoA e PSI).

**Pergunta:** "Isso te dá confiança? Uma auditoria feita pelo próprio dono vale? O que precisaria para você confiar de verdade?"

### Tela 5 — O que existe se der problema

- **Suporte:** só por e-mail e pelos "pedidos" do GitHub; não há telefone.
- **Para não perder os dados:** baixar tudo, apagar a conta, "Salvar cópia de tudo" num arquivo, e a cópia automática trancada.
- **Se o projeto parar:** a promessa de aviso com 60 dias e de baixar tudo.
- **Não existe:**
  - empresa ou CNPJ;
  - seguro;
  - revisão de segurança por alguém de fora;
  - selo;
  - presença na loja de aplicativos com avaliações.

**Pergunta:** "Se você perdesse seus dados ou achasse algo errado, a quem recorreria? Isso basta para você?"

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

Conferidos em 2026-11-30:

- **Uma pessoa só** desenvolve e audita o app; a auditoria é **autorrevisão** e está declarada assim.
- **A auditoria publicada não tem link no app** e está escrita em linguagem técnica.
- **Ninguém de fora revisou** a segurança, a parte jurídica ou a política de privacidade.
- **Não há empresa, CNPJ, telefone nem endereço**; o contato é um e-mail do Gmail.
- **O endereço é "vercel.app"**, não um domínio próprio.
- **Os dados passam por empresas de fora** (Vercel, com servidores que podem estar fora do Brasil; Neon; Google).
- **Não diz como o projeto se mantém** (quem paga a hospedagem) nem quantas pessoas usam.
- **A promessa dos 60 dias** depende da palavra de uma pessoa.
