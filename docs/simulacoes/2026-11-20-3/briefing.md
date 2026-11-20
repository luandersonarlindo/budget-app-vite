# Briefing — simulação 7 (Hábito e retenção), 2026-11-20

Versão do app: igual à da simulação 2 (commit 5b5707e). Blocos 1 e 2 reaproveitados da simulação 5 (com texto literal da página Sobre). Blocos 3 e 4 novos: linha do tempo revelada aos poucos (primeiro dia → semana 1 → mês 1 → mês 3), para corrigir o viés da simulação 6 (roteiro inteiro revelado de uma vez). Fatos conferidos no código: sem notificação nem service worker; sem manifest de PWA; BackupBanner aparece enquanto não houver cópia (adiar = 3 dias) e de novo após 7 dias da última cópia (src/utils/backup.js); cópia de orçamento leva só contas fixas (useBudgets.copyBudget); sem comparação entre meses no Orçamentos. Fato da plataforma: Safari/iOS apaga armazenamento de sites sem interação por 7 dias (ITP).

## Bloco 1 — Problema (Fase 1, sem citar o app)

No Brasil, a maioria das pessoas controla dinheiro de um jeito improvisado:

- **Caderninho ou bloco de notas do celular**: anota algumas contas, esquece outras, perde o caderno.
- **Planilha** (Excel ou Google Sheets): quem sabe montar usa; quem não sabe baixa um modelo pronto e larga em duas semanas.
- **App do banco** (Nubank, Inter, Caixa, Bradesco): mostra o extrato e às vezes separa por categoria, mas cada banco mostra só o seu, e o dinheiro está espalhado entre conta, cartão, Pix, dinheiro vivo.
- **"Olho o saldo e torço"**: muita gente só sabe que o dinheiro acabou quando acaba. Chega no dia 20 sem saber para onde foi o salário.
- **Contas fixas e parcelas**: aluguel, luz, internet, cartão parcelado, empréstimo consignado, carnê. É fácil esquecer uma e pagar juros.
- **Pequeno negócio / MEI**: quem vende comida, doce, roupa, faz unha ou conserta coisas costuma misturar o dinheiro do negócio com o de casa. Vende fiado e anota no caderno. A maquininha mostra o que entrou, mas não o que saiu (ingrediente, gás, transporte, embalagem). No fim do mês, a pessoa não sabe se teve lucro ou se só girou dinheiro.
- **Dividir com outras pessoas**: casal que divide contas, filho que ajuda os pais, família que junta dinheiro — tudo combinado por WhatsApp e de cabeça.


## Bloco 2 — Produto (Fase 2, em linguagem de usuário)

**Como acessar**: é um site. Abre pelo navegador do celular ou do computador. Não precisa baixar nada, não pede cadastro, não pede login, não pede CPF, é grátis. Tem tema claro e escuro e um botão **"Letra grande"** no topo que aumenta tudo na tela.

O menu lateral tem três partes: **Orçamentos**, **Negócio** e **Sobre e privacidade**.

### Sobre e privacidade

- O texto da página diz, literalmente: "Feito por Luanderson Arlindo, como projeto pessoal de estudo. É gratuito, não tem propaganda e não oferece empréstimo nem crédito. O código é aberto e pode ser conferido por qualquer pessoa no GitHub." e "Não pedimos cadastro, CPF, senha nem dados do banco. Tudo o que você lança fica guardado só neste navegador, neste aparelho. Nada é enviado para nenhum servidor."
- Em resumo, diz quem fez: **Luanderson Arlindo**, projeto pessoal de estudo, gratuito, sem propaganda, sem oferecer empréstimo. Tem link para o código aberto no GitHub e um e-mail de contato.
- Explica que tudo o que você lança fica **só neste navegador, neste aparelho**, e que nada é enviado para servidor nenhum.
- Botões **"Salvar cópia de tudo"** e **"Restaurar cópia"**. No celular, salvar abre o menu de compartilhar, então dá para mandar o arquivo direto para o seu WhatsApp ou Drive. Em outro aparelho, "Restaurar cópia" traz tudo de volta.
- Se você tem dados e não salvou cópia há mais de 7 dias, aparece uma faixa amarela no topo: "Você ainda não salvou uma cópia dos seus dados... [Salvar cópia agora] [Depois]".

### Orçamentos (dinheiro pessoal / da casa)

- Você cria um **orçamento** com um nome (ex.: "Nov-2026") e o valor que tem para gastar.
- Ele vem dividido em três categorias sugeridas: **Essencial** 50% (contas da casa), **Reserva** 20% (dinheiro guardado) e **Lazer** 30% (passeios, delivery). Dá para mudar os percentuais, escolher quais usar ou criar categorias suas ("Pets", "Saúde").
- **Lançamento rápido**: no topo do orçamento tem uma linha só. Você escreve "mercado 52,30" e aperta Enter (ou toca no microfone e fala). Escolhe a categoria ao lado. Fica lançado como pago, com a data de hoje.
- Ou pelo formulário completo: descrição, valor, **data (ou vencimento)**, categoria, e a caixa **"Conta fixa (repete todo mês)"** para aluguel, internet, parcela. Cada despesa tem status Pendente, Pago ou Cancelado.
- **Painel "Contas a pagar"** em cada orçamento: "Ainda falta pagar R$ X (N contas pendentes)", "Sobra depois de pagar tudo R$ Y", a lista de contas **vencidas** em vermelho e as que **vencem nos próximos 7 dias**. No card do orçamento, na lista, aparece "1 conta vencida" ou "2 contas vencem em até 7 dias".
- **Criar o mês seguinte**: o botão de copiar orçamento leva só as contas fixas, como Pendente e com a data no mês seguinte. Gastos avulsos ficam de fora.
- **Importar extrato (CSV)**: no app do banco (Nubank, Inter) você exporta o extrato ou a fatura em arquivo CSV e escolhe aqui. O site mostra a lista de gastos encontrados, você desmarca o que não quer, escolhe a categoria e importa. O que já estava lançado vem desmarcado. Entradas de dinheiro (salário, Pix recebido) são ignoradas.
- Barras de progresso por categoria: verde, amarela a partir de 70%, vermelha a partir de 90%.

### Negócio (pequeno negócio / MEI)

- Você cria **períodos** (ex.: "Nov 2026") e lança **receitas** e **despesas** com descrição, valor e data.
- **Lançamento rápido** também aqui: "bolo de pote 15" e escolhe "Venda (entrou)" ou "Gasto (saiu)".
- **Fiado**: na receita, a caixa "Ainda não recebi (fiado)" pede o nome do cliente e o WhatsApp dele (opcional).
- **Painel "Quem me deve: R$ X"** no topo do Negócio, juntando o fiado de todos os períodos. Cada cliente tem botão **"Cobrar"**, que abre o WhatsApp com a mensagem pronta ("Oi, Dona Fátima! Passando pra lembrar do valor de R$ 180,00 referente a instalação de chuveiro do dia 12/08/2026. Pode ser por Pix."), e **"Recebi"**, que tira da lista.
- Resumo do período: **resultado** (quanto sobrou), "De cada R$ 100 que entraram, sobraram R$ X", e "Ainda a receber (fiado)".
- Gráficos de receitas vs despesas por período e de evolução do resultado. Dois gráficos **"De onde vem mais dinheiro"** e **"Para onde vai mais dinheiro"**, que mostram as vendas e os gastos que mais pesam.
- **Relatório do ano**: tabela de janeiro a dezembro com "Vendido", "Já recebido", "Gastos" e "Sobrou", pela data de cada lançamento. Diz que o "Vendido" é o valor que o MEI informa na declaração anual (DASN-SIMEI) e manda conferir com o contador. Botão "Baixar para o contador" gera uma planilha.

### Nos dois módulos

- Menu **Exportar / Importar**: planilha para Excel/Google Sheets e arquivo de backup do módulo. Importar não duplica: o que já existe é pulado, e aparece uma mensagem dizendo quantos entraram e quantos foram pulados.

## Bloco 3 — Depois do primeiro dia: a primeira semana e o primeiro mês (Fase 3)

Você usou o site no primeiro dia como descreveu. Isto é o que acontece de verdade nas semanas seguintes. Tudo foi conferido no site.

**Na primeira semana**
- O site **não manda nenhum aviso**: nem notificação no celular, nem e-mail, nem WhatsApp. Se você não lembrar de abrir, nada acontece.
- Ele também não fica como aplicativo na tela do celular. Para abrir, você procura o link na conversa do WhatsApp ou no histórico do navegador (dá para criar um atalho na tela inicial pelo menu do navegador, mas o site não ensina).
- Quando você abre, o painel "Contas a pagar" mostra as contas que vencem nos próximos 7 dias e as vencidas em vermelho. O lançamento rápido continua no mesmo lugar.
- Enquanto você não salvar nenhuma cópia, aparece a faixa amarela no topo: "Você ainda não salvou uma cópia dos seus dados..." com [Salvar cópia agora] e [Depois]. "Depois" some com ela por 3 dias e ela volta. Depois de salvar, ela só reaparece se passar 7 dias sem nova cópia.
- **No iPhone (Safari):** se você passar 7 dias sem abrir o site, o próprio iPhone pode apagar os dados dele. No Android isso não acontece.

**Na virada do mês (dia 1º)**
- Nada aparece sozinho. O orçamento do mês novo **não é criado automaticamente**: você precisa criar um novo ou tocar no ícone de copiar (sem texto) no cartão do mês passado. A cópia leva só as contas marcadas como "Conta fixa", como Pendente, com data no mês novo. Os gastos avulsos ficam no mês velho.
- No Negócio, o período do mês novo também precisa ser criado ou copiado. O "Quem me deve" continua juntando o fiado de todos os meses.
- Não aparece nenhum resumo do mês que passou ("você gastou X, sobrou Y"); para ver, você abre o orçamento antigo e olha as barras.

## Bloco 4 — Três meses depois (Fase 4)

Isto é o que existe, de verdade, para quem continuou usando até o 3º mês, e o que acontece com quem parou.

**Para quem continuou**
- No Orçamentos, cada mês é um cartão separado. **Não existe comparação entre meses** nem gráfico "este mês x mês passado". Também não há meta de economia nem busca.
- No Negócio, os gráficos de receitas x despesas e de evolução do resultado já mostram 3 períodos, e o **Relatório do ano** mostra janeiro a dezembro.
- A faixa amarela de cópia volta a cada 7 dias sem cópia salva.
- Ainda **nenhum aviso** chega no celular: conta vencida, DAS, fiado atrasado, fim do mês, nada. Tudo só aparece se você abrir.

**Para quem parou**
- O site não manda nada chamando de volta. Os dados continuam no aparelho (a não ser no iPhone sem abrir por 7 dias, ou se o navegador foi limpo, ou se trocou de celular sem ter salvo cópia). Se voltar depois de semanas, os meses que você não criou não existem: você recomeça do mês atual.

**Pontos fracos que continuam valendo**
1. Dados só no aparelho; perder ou trocar de celular sem cópia apaga tudo.
2. Sem conta nem login; não dá para dividir com família ou sócio.
3. Precisa de internet para abrir; não funciona offline.
4. Importar do banco é manual (CSV de Nubank/Inter); maquininha e Pix não entram sozinhos.
5. Projeto de uma pessoa só; ninguém garante que o site continua no ar.

