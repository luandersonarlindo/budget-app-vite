# Briefing comum — rodada 5: navegação, lista de meses, "Mais" e "Opções"

Você é um especialista sênior (10+ anos) avaliando, no **Budget App**, como a pessoa **se move pelo app**: o botão Menu e a lateral, o tamanho da letra, a lista de meses da casa (Novo mês, Tipos de gasto, cartão do mês com Abrir o mês e Opções), o menu "Mais" dentro do mês e a página "Sobre e privacidade". Celular (PWA, pt-BR).

## O produto (resumo de `PRODUCT.md` e `docs/DESIGN.md`, na raiz do projeto)
- Público: renda baixa ou variável; idosos e quem lê pouco; Android simples; às vezes sem internet.
- Princípios: anotar mais rápido que esquecer; nada depende de ler bem (palavra simples, **ícone com nome escrito**, cor nunca sozinha); menos é mais.
- Cada linha mostra no máximo uma ação; o resto fica em "Opções" (botão com a palavra). "Mais" guarda o que é raro. O topo tem sempre "Menu" e o tamanho da letra (Normal/Grande/Maior, até 150%). Alvos de toque 44 px; contraste 4,5:1.

## O que olhar (capturas reais, `docs/simulacoes/ux-ui-5/antes/`)
Leia com a ferramenta Read. Nome: `<combinação>__<estado>.png`. Combinações: `390-claro-normal`, `390-escuro-normal`, `390-claro-maior` (letra Maior), `360-claro-maior`.
1. `01-menu-aberto` — a lateral aberta (Início, Dinheiro de casa, Meu negócio, Sobre e privacidade, Tela escura)
2. `02-casa-lista` — Dinheiro de casa: Novo mês, Tipos de gasto, cartão do mês
3. `03-casa-opcoes-do-mes` — menu Opções do mês (Editar, Copiar, Apagar)
4. `04-casa-novo-mes` — formulário de novo mês
5. `05-casa-tipos-de-gasto` — Tipos de gasto
6. `06-mes-mais` — o menu "Mais" dentro do mês
7. `07-tamanho-da-letra` — o botão do tamanho da letra
8. `08-sobre` — Sobre e privacidade

**Ignore** o quadro bege "Você está vendo um exemplo" (só no modo exemplo) e os números (de mentira).

## Fora do escopo
- Vitrine e login (congelados). O conteúdo do mês (rodadas 1–3), o negócio (rodada 4), conta/PIN/compartilhar (rodada 6).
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
