# Briefing — simulação 5 (Confiança e dados), 2026-11-20

Versão do app: igual à da simulação 2 (nenhuma mudança em src/ desde o commit 5b5707e). Blocos 1 e 2 reaproveitados das simulações 2 a 4 (escritos a partir das telas reais no Chrome); no Bloco 2 entrou o texto literal da página Sobre (src/components/AboutPage.jsx). Bloco 3 ganhou 4 pontos fracos de confiança (13 a 16), conferidos no código: não há senha no site nem no arquivo de cópia, não há manifest/PWA, só a página Sobre.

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

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

Conferidos no código em 2026-11-20. Todos ainda valem.

1. **Os dados continuam só naquele aparelho.** Não sincroniza celular e computador. Se limpar o navegador ou trocar de celular sem ter salvo a cópia, perde tudo. A proteção é a pessoa lembrar de salvar a cópia (o site avisa a cada 7 dias) e guardar o arquivo.
2. **Não tem conta nem login.** Não dá para dividir o mesmo orçamento com cônjuge, família ou sócio; cada um teria o seu, separado.
3. **O aviso de conta vencida só aparece quando você abre o site.** Não chega notificação no celular.
4. **Precisa de internet para abrir o site.** Não funciona offline. O microfone também depende de internet e do navegador (em alguns celulares não aparece).
5. **Importar do banco não é automático.** É preciso entrar no app do banco, exportar o arquivo CSV e escolher no site. Não conecta com Pix, cartão, maquininha, Uber ou 99. Só foi pensado para Nubank e Inter; outros bancos podem não funcionar.
6. **No Negócio, gastos não têm categoria.** Não tem controle de estoque, nem separação de pró-labore, nem histórico de cobranças feitas.
7. **O relatório do ano não separa comércio de serviço** (a declaração do MEI pede separado) e não avisa se você passou do limite de faturamento do MEI.
8. **A conta fixa só vai para o mês seguinte quando você mesmo cria o mês seguinte** (botão de copiar). Não aparece sozinha no dia 1º.
9. **Os gráficos "de onde vem / para onde vai" agrupam pelo texto digitado:** "Gás" e "gás de cozinha" viram itens diferentes.
10. **Os gráficos por período seguem a ordem em que os períodos foram criados**, não a data.
11. **Não tem busca nem filtro** de despesas, nem metas de economia, nem comparação entre meses no Orçamentos.
12. **É projeto de uma pessoa só.** Tem nome e contato, mas não é empresa nem banco; ninguém garante que o site vai continuar no ar.
13. **O site não tem senha.** Quem pegar o seu celular desbloqueado e abrir o navegador vê todos os seus lançamentos.
14. **O arquivo de cópia não tem senha.** Quem receber ou achar o arquivo (no seu WhatsApp, no Drive, num celular emprestado) consegue abrir tudo no site.
15. **Não está na Play Store nem na App Store.** É um endereço de site (termina em github.io). Não tem CNPJ, termos de uso nem política de privacidade formal, só a página "Sobre e privacidade".
16. **"Código aberto" quer dizer que qualquer um pode ler o código, não que alguém conferiu.** Ninguém de fora auditou o site.
