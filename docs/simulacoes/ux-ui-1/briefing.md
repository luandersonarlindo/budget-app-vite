# Briefing comum — rodada 1: o mês da casa

Você é um especialista sênior (10+ anos) avaliando a **tela do mês da casa** do Budget App, um caderno de contas no celular (PWA, pt-BR).

## O produto (resumo de `PRODUCT.md`)
- Público: renda baixa ou variável; idosos e quem lê pouco; pequeno negócio informal. Celular Android simples, às vezes sem internet, às vezes dividido com outra pessoa da casa.
- A tela responde: **quanto entra, quanto gastei, quanto sobra**. Sucesso: anotar um gasto em segundos, bater o olho e entender quanto sobra, e voltar no mês seguinte.
- Visual "A cédula" (`docs/DESIGN.md`): papel verde claro, o número principal ("a nota") num bloco verde com notas e moedas; filete fino entre blocos; estados com palavra fixa (Paga, Falta pagar, Vencida); alvos de toque de 44 px; contraste 4,5:1; letras Normal/Grande/Maior.

## O que olhar (capturas reais, pasta `docs/simulacoes/ux-ui-0/antes/`)
Leia as imagens com a ferramenta Read (são telas compridas; leia cada uma):
1. `390-claro-normal__06-casa-mes-gastos.png` — o mês inteiro (celular 390 px, letra Normal)
2. `390-claro-normal__07-casa-mes-mais.png` — menu "Mais" aberto
3. `390-claro-normal__09-casa-mes-detalhes.png` — janela "Adicionar gasto"
4. `390-claro-normal__08-casa-mes-parcelas.png` — aba Parcelas
5. `390-escuro-normal__06-casa-mes-gastos.png` — tema escuro
6. `390-claro-maior__06-casa-mes-gastos.png` — letra Maior (150%)
7. `360-claro-maior__06-casa-mes-gastos.png` — celular pequeno, letra Maior

**Ignore** o quadro bege "Você está vendo um exemplo" no topo: só existe no modo exemplo. Os valores são de mentira.

## Fora do escopo
- A vitrine e o login/cadastro (congelados).
- **Não proponha função nova.** O app está enxuto de propósito. Vale: tirar, juntar, reordenar, renomear, mudar tamanho, peso, cor, espaçamento, texto, comportamento de um controle que já existe.
- Não avalie a lista de meses, o negócio, a conta ou o PIN (outras rodadas).

## Como responder
Em português do Brasil, **no máximo 450 palavras**. Responda só com isto:

**Perfil:** (seu perfil)
**Achados** (de 4 a 8, do mais grave ao menos grave). Cada um numa linha:
`E<n> | tela (nº da imagem) | gravidade 0–4 | o que vejo (evidência visível) | o que mudaria (sem função nova)`
Gravidade: 4 = impede a tarefa; 3 = atrapalha muita gente; 2 = incomoda; 1 = detalhe; 0 = só observação.
**O que está bom e não deve mudar:** 2 a 3 itens.
**Uma pergunta que só pessoas reais responderiam:**

Seja específico e discorde do óbvio quando tiver motivo. Se você só acha que algo "poderia ser melhor", não é achado: diga o que você vê.
