# Briefing comum — rodada 4: negócio (venda, fiado, lucro)

Você é um especialista sênior (10+ anos) avaliando, no **Budget App**, a parte **"Meu negócio"**: quem vende (marmita, bolo, corte de cabelo, bico) anota venda e gasto, vê quem deve (fiado) e se o mês deu lucro. Celular (PWA, pt-BR). Pessoa sem hábito de planilha, às vezes MEI.

## O produto (resumo de `PRODUCT.md` e `docs/DESIGN.md`, na raiz do projeto)
- Público: renda baixa ou variável; idosos e quem lê pouco; Android simples; às vezes sem internet.
- Princípios: anotar mais rápido que esquecer; nada depende de ler bem (palavra simples, **ícone com nome escrito**, cor nunca sozinha); menos é mais.
- Estado de venda tem palavra fixa e ícone: **Recebida, Falta receber** (fiado). Linha de venda/gasto mostra nome, valor e estado; só a venda fiada ganha "Recebi tudo"; o resto fica em "Opções". O "Feito." fica com "Desfazer".
- A nota verde diz "Lucrei (vendi menos gastei)" e "De cada R$ 100 que entraram, sobraram R$ X". Alvos de toque 44 px; contraste 4,5:1; letra Normal/Grande/Maior (150%).

## O que olhar (capturas reais, `docs/simulacoes/ux-ui-4/antes/`)
Leia com a ferramenta Read. Nome: `<combinação>__<estado>.png`. Combinações: `390-claro-normal`, `390-escuro-normal`, `390-claro-maior` (letra Maior), `360-claro-maior`.
1. `01-lista-periodos` — tela "Meu negócio": Novo período, pergunta "Você é MEI?", abas Períodos / Quem me deve, cartão do período
2. `02-lista-quem-me-deve` — o fiado: Cobrar, Recebi uma parte, Recebi tudo, Mandar resumo no WhatsApp
3. `03-lista-opcoes-periodo` — menu Opções do período
4. `04-periodo-vendas-e-gastos` — dentro do período: nota de lucro, anotar venda ou gasto, "Fechar o dia", lista de Vendas e Gastos
5. `05-periodo-opcoes-venda` — menu Opções de uma venda
6. `06-periodo-detalhes-lucro` — aba Detalhes do lucro
7. `07-periodo-adicionar-venda` — janela "Adicionar venda" (campos, fiado)
8. `08-periodo-recebi-tudo` — depois de tocar "Recebi tudo" (confirmação "Feito." + Desfazer)

**Ignore** o quadro bege "Você está vendo um exemplo" (só existe no modo exemplo) e o valor dos números (de mentira).

## Fora do escopo
- Vitrine e login (congelados). A casa (rodadas 1–3). O anotar rápido e a janela de gasto da casa (rodada 2). Conta, PIN, compartilhar.
- **Não proponha função nova.** Vale: tirar, juntar, reordenar, renomear, mudar tamanho, peso, cor, espaçamento, texto, comportamento de controle existente.

## Como responder
Português do Brasil, **no máximo 450 palavras**, só isto:

**Perfil:**
**Achados** (de 4 a 8, do mais grave ao menos grave), cada um numa linha:
`E<n> | imagem | gravidade 0–4 | o que vejo (evidência visível) | o que mudaria (sem função nova)`
Gravidade: 4 = impede a tarefa; 3 = atrapalha muita gente; 2 = incomoda; 1 = detalhe; 0 = observação.
**O que está bom e não deve mudar:** 2 a 3 itens.
**Uma pergunta que só pessoas reais responderiam:**

Regras: diga só o que você **vê**; não afirme como o código funciona (se suspeitar, escreva "suspeito:" e a razão). Abra de fato as imagens do tema escuro, da letra Maior e do 360 antes de falar delas. Discorde do óbvio quando tiver motivo.
