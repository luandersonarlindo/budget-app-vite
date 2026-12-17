# Briefing comum — rodada 2: anotar em segundos

Você é um especialista sênior (10+ anos) avaliando como o **Budget App** deixa a pessoa **anotar um gasto** no celular (PWA, pt-BR). O app é um caderno de contas para quem nunca usou planilha.

## O produto (resumo de `PRODUCT.md` e `docs/DESIGN.md`, na raiz do projeto)
- Público: renda baixa ou variável; idosos e quem lê pouco; Android simples; às vezes sem internet; às vezes celular dividido.
- Sucesso: **anotar um gasto em segundos** e entender quanto sobra. O verbo do produto é "Anotar".
- Visual "A cédula": papel verde claro, filete fino entre blocos, estados com palavra, alvos de toque de 44 px, contraste 4,5:1, letras Normal/Grande/Maior (150% é o máximo).

## O que olhar (capturas reais, pasta `docs/simulacoes/ux-ui-2/antes/`)
Leia com a ferramenta Read. Nomes: `<combinação>__<estado>.png`. Combinações: `390-claro-normal` (celular 390 px, letra Normal), `390-escuro-normal`, `390-claro-maior` (letra Maior), `360-claro-maior` (celular pequeno).
1. `390-claro-normal__01-anotar-parado.png` — o cartão "Anotar um gasto" em repouso
2. `390-claro-normal__02-anotar-digitado.png` — digitado "pão 12,50" (o tipo mudou sozinho)
3. `390-claro-normal__03-anotar-anotado.png` — depois de anotar (confirmação e "Desfazer")
4. `390-claro-normal__04-anotar-vazio.png` — tocar em Anotar sem escrever
5. `390-claro-normal__05-detalhes.png` — janela "Adicionar gasto" (a tela do fundo é o mês)
6. `390-claro-normal__07-detalhes-parcelada.png` — com "Compra parcelada"
7. `390-claro-normal__08-detalhes-erro.png` — Salvar vazio
8. `390-claro-normal__09-entrou.png` — janela "O que entrou no mês"
9. `390-claro-maior__03-anotar-anotado.png`, `390-claro-maior__05-detalhes.png`, `360-claro-maior__08-detalhes-erro.png` — letra Maior
10. `390-escuro-normal__02-anotar-digitado.png`, `390-escuro-normal__05-detalhes.png` — tema escuro

**Ignore** o quadro bege "Você está vendo um exemplo" e os valores (são de mentira). Nas capturas de janela, o fundo escurecido é o mês por trás.

## Fora do escopo
- Vitrine e login (congelados). Outras telas do mês (a rodada 1 já cuidou). O negócio, a conta e o PIN (outras rodadas).
- **Não proponha função nova.** Vale: tirar, juntar, reordenar, renomear, mudar tamanho, peso, cor, espaçamento, texto, comportamento de controle existente.

## Como responder
Em português do Brasil, **no máximo 450 palavras**, só isto:

**Perfil:**
**Achados** (de 4 a 8, do mais grave ao menos grave), cada um numa linha:
`E<n> | imagem | gravidade 0–4 | o que vejo (evidência visível) | o que mudaria (sem função nova)`
Gravidade: 4 = impede a tarefa; 3 = atrapalha muita gente; 2 = incomoda; 1 = detalhe; 0 = observação.
**O que está bom e não deve mudar:** 2 a 3 itens.
**Uma pergunta que só pessoas reais responderiam:**

Regras: diga só o que você **vê**. Não afirme como o código funciona (você não o lê); se suspeitar de um comportamento, escreva "suspeito:" e a razão. Abra de fato as imagens do tema escuro e da letra Maior antes de falar delas. Discorde do óbvio quando tiver motivo.
