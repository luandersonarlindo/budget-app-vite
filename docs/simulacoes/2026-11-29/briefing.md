# Briefing da simulação — 2026-11-29 (série 2, simulação 1)

**Versão do app:** a de produção (https://budget-app-vite-chi.vercel.app, `main` `0b6f08e`), rodando no Docker local na branch `simulacoes-usuarios` (`localhost:5173`, HTTP 200).

**Fonte do bloco Produto:** as telas percorridas no navegador entre 28 e 29/11, durante as etapas de design: vitrine, entrar, Início, Dinheiro de casa (mês, abas, diálogos, "Opções"), Meu negócio (lista, período, abas, fiado), Minha conta e Sobre. Também `README.md` e `docs/requisitos.md`. Não houve uma passada nova só para esta simulação: o app não mudou desde a última conferida (merge `b8f8427`), e os commits seguintes mexeram só em documentos e na configuração.

## Bloco 1 — Problema (Fase 1, sem citar o app)

No Brasil, a maioria das pessoas controla dinheiro de um jeito improvisado:

- **Caderninho ou bloco de notas do celular**: anota algumas contas, esquece outras, perde o caderno.
- **Planilha** (Excel ou Google Sheets): quem sabe montar usa; quem não sabe baixa um modelo pronto e larga em duas semanas.
- **App do banco** (Nubank, Inter, Caixa, Bradesco): mostra o extrato e às vezes separa por categoria, mas cada banco mostra só o seu, e o dinheiro está espalhado entre conta, cartão, Pix e dinheiro vivo.
- **"Olho o saldo e torço"**: muita gente só sabe que o dinheiro acabou quando acaba. Chega no dia 20 sem saber para onde foi o salário.
- **Contas fixas e parcelas**: aluguel, luz, internet, cartão parcelado, empréstimo consignado, carnê. É fácil esquecer uma e pagar juros.
- **Pequeno negócio / MEI**: quem vende comida, doce, roupa, faz unha ou conserta coisas costuma misturar o dinheiro do negócio com o de casa. Vende fiado e anota no caderno. A maquininha mostra o que entrou, mas não o que saiu (ingrediente, gás, transporte, embalagem). No fim do mês, a pessoa não sabe se teve lucro ou se só girou dinheiro.
- **Dividir com outras pessoas**: casal que divide contas, filho que ajuda os pais, família que junta dinheiro, tudo combinado por WhatsApp e de cabeça.

## Bloco 2 — Produto (Fase 2, em linguagem de usuário)

**Como acessar:** é um site, no endereço budget-app-vite-chi.vercel.app. Abre pelo navegador do celular ou do computador e pode ser "instalado" na tela inicial como um aplicativo. É grátis, sem propaganda e sem empréstimo. Depois de aberto uma vez, funciona sem internet.

**Página de entrada (vitrine):** explica o app com desenhos, contadores e três passos, e tem o botão "Criar conta grátis".

**Entrar e criar a conta:** para usar o app é **preciso ter conta**, de dois jeitos:
- pelo Google;
- com e-mail e senha, confirmando o e-mail por um link.

Para criar, a pessoa marca "Tenho 18 anos ou mais e aceito os Termos e a Política de Privacidade". O app não pede CPF nem dados do banco. Todo e-mail termina com o aviso "O Budget App nunca pede código, senha ou PIN por telefone ou WhatsApp".

**Início:** a pergunta "O que você quer anotar?", com dois cartões: "Meu dinheiro de casa" e "Meu negócio / vendas". O menu lateral tem a palavra "Menu" escrita e os itens Início, Dinheiro de casa, Meu negócio, Minha conta e Sobre e privacidade. Em cima ficam os botões "Letra: Normal" (4 tamanhos) e "Tela escura/clara".

### Dinheiro de casa

- **Primeira tela:** uma pergunta só, "Quanto entra neste mês?", com um campo de valor, o botão do microfone para falar o valor e "Começar". Quem quiser escolhe os tipos de gasto antes.
- **Mês:** cada mês tem nome (ex.: "Novembro 2026") e o valor que entra. O mês novo é criado sozinho no primeiro acesso do mês, já com as contas fixas e as parcelas.
- **Tipos de gasto:** por padrão, Essencial (50%), Reserva (20%) e Lazer (30%), com a explicação de que é só uma sugestão. Dá para mudar as porcentagens e criar tipos seus.
- **Lançamento rápido:** uma linha só, por exemplo "mercado 52,30". Pode digitar ou falar no microfone. Aparece "✓ Anotado: mercado · R$ 52,30". Parcela também entra assim: "geladeira 3 de 12 250".
- **Abas do mês:**
  - **Gastos:** cada tipo de gasto mostra limite, gasto e quanto ainda tem, com uma barra que fica amarela perto do limite e vermelha quando passa. Os gastos aparecem em linhas com o status ao lado (Pendente, Pago ou Cancelado) e um botão "⋯ Opções" (Editar, Mover para outro tipo, Apagar).
  - **Contas e parcelas:** "Ainda falta pagar" e "Sobra depois de pagar tudo", as contas vencidas em vermelho, as que vencem em 7 dias e quanto falta de cada compra parcelada. A aba mostra quantas contas estão vencidas.
  - **Dividir e lembrar:** dividir as contas com outra pessoa (quem pagou o quê e o acerto do mês, por exemplo "Thaís deve R$ 80,00 a Rafael"), lembretes na agenda do celular e o resumo da semana para mandar no WhatsApp.
- **Adicionar gasto** (formulário numa janelinha): tipo, o que foi, valor, data ou vencimento, "Conta fixa (repete todo mês)" e "Compra parcelada".
- **Importar extrato** do banco em arquivo CSV (Nubank e Inter).
- **Copiar o mês** para o seguinte.

### Meu negócio

- **Períodos:** um por mês, por exemplo. Cada período mostra o resultado (quanto sobrou), o que entrou, o que saiu e quanto sobra a cada R$ 100.
- **Abas da lista:** Períodos, "Quem me deve (n)" e Gráficos.
- **Lançamento rápido em frase:** "vendi 3 marmitas de 18 pra Joana fiado" vira uma venda de R$ 54,00, fiado, da cliente Joana.
- **Fechar o dia:** valores em dinheiro, Pix e cartão, ou o total da semana para quem passou dias sem anotar.
- **Fiado:** "Quem me deve" mostra cada cliente e quanto deve, com os botões "Cobrar" (abre o WhatsApp com a mensagem pronta) e "Recebi".
- **Abas do período:** "Vendas e gastos", "Resumo e lucro" (resultado, margem e lucro por produto, quando a venda tem produto e custo) e Gráficos ("De onde vem mais dinheiro" e "Para onde vai mais dinheiro").
- **Relatório do ano:** o faturamento de cada mês para a declaração anual do MEI, com o botão "Baixar para o contador".
- Avisos de fiado no celular e o resumo da semana pelo WhatsApp.

### Minha conta

- **Cópia automática:** ligada, os lançamentos sobem **trancados no próprio celular** (nem quem cuida do servidor consegue ler) e aparecem iguais nos outros aparelhos da conta.
- Ao ligar, a pessoa recebe um **código de recuperação** para guardar.
- **Pessoa de confiança:** até 3 códigos para dar a alguém de confiança, que destravam a cópia num aparelho novo e não deixam ninguém ler nada.
- **Aparelhos conectados**, com desconectar.
- "Baixar tudo o que a conta guarda", "Apagar a conta" (sem volta) e "Corrigir meu nome".

### Sobre e privacidade

- Quem fez: Luanderson Arlindo, de Lagoa de Itaenga (PE), como projeto pessoal; o código é aberto no GitHub.
- "Salvar cópia de tudo" num arquivo, com senha opcional, e "Restaurar cópia".
- **PIN** para abrir o site no aparelho e um botão "Sair rápido", que troca a tela por uma busca da previsão do tempo.
- Aviso: "O Budget App nunca liga, nunca manda mensagem no WhatsApp e nunca pede código".
- Política de Privacidade e Termos em linguagem simples, e o e-mail do responsável pelos dados.

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

Conferidos com o código e os documentos em 2026-11-29:

- **Precisa de conta para usar.** Sem Google ou e-mail e senha, não dá nem para experimentar. O app não tem modo de teste com exemplo.
- **A cópia automática é opcional.** Se a pessoa não ligar, os lançamentos ficam só naquele navegador: limpar o navegador ou trocar de celular apaga tudo, a menos que ela tenha salvo o arquivo. Se ligar e perder todos os aparelhos **e** o código de recuperação, sem pessoa de confiança, ninguém consegue recuperar, nem o responsável.
- **Não conecta com o banco, o Pix, o cartão ou a maquininha.** O extrato só entra por arquivo CSV, e só do Nubank e do Inter. O resto é digitado ou falado.
- **Os avisos com o site fechado só chegam no Chrome do Android**, com o site instalado, cerca de uma vez por dia. No iPhone e nos outros navegadores, o aviso aparece só ao abrir o site; para o resto, há os lembretes na agenda.
- **Não dá para compartilhar com o cônjuge ou o sócio.** Cada pessoa tem a sua conta. O "Dividir as contas" só anota quem pagou o quê, e a outra pessoa não vê nada.
- **Os tipos de gasto padrão são abstratos** (Essencial, Reserva, Lazer, pela regra 50/20/30). Não vêm "Contas da casa", "Comida" e "Transporte".
- **Não tem** metas de economia, comparação entre meses, "quanto posso gastar por dia" nem busca de gastos.
- **No Negócio, não tem** estoque, comissão de funcionário, venda parcelada no cartão, aviso do teto do MEI nem lembrete do DAS (foi retirado).
- **Feito por uma pessoa só**, sem empresa e sem atendimento por telefone; o suporte é por e-mail.
- **Ninguém de fora revisou a segurança nem a parte jurídica.** A auditoria foi feita pelo próprio responsável, com testes e um relatório publicado, e o código é aberto para quem quiser conferir.
- **O endereço é "vercel.app"**, não um ".com.br" próprio.
- **O PIN impede abrir o site, mas não tranca os dados guardados no navegador.**
- Se o projeto parar, a promessa é avisar com 60 dias de antecedência.
