# Briefing da simulação — 2026-11-17

Fonte: `README.md`, `Gia do projeto.md` e textos visíveis em `src/components/`. O app estava rodando no Docker (`localhost:5173`, HTTP 200), mas a extensão do Chrome estava desconectada, então as telas não foram percorridas no navegador. O bloco Produto foi escrito a partir dos textos de tela no código.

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

**Como acessar**: é um site. Abre pelo navegador do celular ou do computador. Não precisa baixar nada, não pede cadastro, não pede login, não pede CPF, é grátis. Tem tema claro e escuro.

O menu lateral tem duas partes: **Orçamentos** e **Negócio**.

### Orçamentos (dinheiro pessoal / da casa)

- Você cria um **orçamento** com um nome (a sugestão na tela é algo como "Jan-2026") e o valor total que tem para gastar naquele período.
- O orçamento é dividido em **categorias**. Por padrão vem a **regra 50/20/30**: 50% para "Gastos Essenciais" (o dia a dia), 20% para "Prioridades Financeiras" (investimento e poupança) e 30% para "Estilo de Vida" (lazer e hobbies).
- Dá para ligar "Personalizar categorias", escolher quais usar e mudar os percentuais. A soma precisa dar 100%, senão aparece o aviso "A soma dos percentuais deve ser 100%".
- Dá para criar categorias suas, como "Pets" ou "Saúde", com um percentual sugerido. Uma categoria que já está sendo usada em algum orçamento não pode ser apagada.
- Dentro de cada categoria você lança **despesas**: descrição (ex.: "Aluguel", "Mercado") e valor. Cada despesa tem um **status**: Pendente (padrão), Pago ou Cancelado. Despesa cancelada não conta no gasto.
- Cada categoria e cada orçamento mostram uma **barra de progresso**: verde enquanto gastou menos de 70%, amarela de 70% a 89%, vermelha a partir de 90%.
- Dá para **mover** uma despesa de uma categoria para outra e **copiar** um orçamento inteiro (por exemplo, para usar como base do mês seguinte).
- Antes de apagar orçamento, despesa ou categoria, o app pergunta "Tem certeza que deseja remover...?".
- As listas mostram primeiro o que foi lançado por último, com páginas.

### Negócio (pequeno negócio / MEI)

- Você cria **períodos** (ex.: "Maio-2026").
- Em cada período lança **receitas** (ex.: "Venda X") e **despesas** (ex.: "Fornecedor Y"), cada uma com descrição e valor.
- O app calcula sozinho o **resultado** (receitas menos despesas) e a **margem**.
- **Gráficos**: "Receitas vs Despesas" e "Evolução do resultado" por período, com filtro Todos / Últimos 3 meses / Último mês. Um gráfico de rosca com o resumo do período.
- **Diagrama de Pareto**: um gráfico que mostra quais fontes de receita trazem a maior parte do faturamento e quais custos levam a maior parte do gasto (a ideia dos "80/20").
- Dá para **copiar** um período inteiro.

### Nos dois módulos

- Menu **Exportar / Importar**: "Exportar JSON" (arquivo de backup que o app consegue ler de volta), "Exportar CSV" (planilha para abrir no Excel ou Google Sheets) e "Importar JSON" (carregar um backup).

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

Conferidos no código em 2026-11-17; todos ainda valem.

1. **Os dados ficam só naquele navegador, naquele aparelho.** Limpar o histórico/dados do navegador, usar aba anônima, trocar de celular ou formatar o computador apaga tudo, a menos que a pessoa tenha exportado o backup antes. O que você lança no celular não aparece no computador.
2. **Não tem login nem conta.** Não dá para dividir o mesmo orçamento com cônjuge, família ou sócio.
3. **Despesas e receitas não têm data nem dia de vencimento.** Não tem lembrete de conta a pagar.
4. **Não tem despesa fixa/recorrente** (aluguel, internet, parcela): é preciso copiar o orçamento ou lançar de novo todo mês.
5. **Tudo é digitado à mão.** Não importa extrato do banco nem conecta com Pix, cartão ou maquininha.
6. **No Negócio, receitas e despesas não têm categoria nem status** (pago / a receber). Não tem controle de fiado, contas a receber, estoque, nem separação do pró-labore.
7. **O Pareto agrupa pelo texto digitado**: "Gás" e "gás de cozinha" viram dois itens diferentes.
8. **Os gráficos seguem a ordem em que os períodos foram criados**, não a data escrita no nome. Se criar "Março" antes de "Janeiro", o gráfico fica fora de ordem.
9. **Importar um backup soma com o que já existe.** Importar o mesmo arquivo duas vezes duplica tudo.
10. **Não tem busca nem filtro** de despesas.
11. **Não tem metas de economia, relatório anual, nem comparação entre meses** no módulo Orçamentos.
12. **Erro ao importar aparece numa janelinha de alerta do navegador**, sem explicação do que fazer.
13. **A interface mistura um pouco de inglês** (o subtítulo "Finance Workspace" no menu).
14. **Não se sabe quem fez o app**: não tem página "sobre", política de privacidade ou contato.
