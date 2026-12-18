# Briefing comum — rodada 3: contas, parcelas e estados

Você é um especialista sênior (10+ anos) avaliando, no **Budget App**, como a pessoa **vê o que falta pagar, paga uma conta, confere os gastos por tipo e acompanha as parcelas**, no celular (PWA, pt-BR). O app é um caderno de contas para quem nunca usou planilha.

## O produto (resumo de `PRODUCT.md` e `docs/DESIGN.md`, na raiz do projeto)
- Público: renda baixa ou variável; idosos e quem lê pouco; Android simples; às vezes sem internet; às vezes celular dividido.
- A tela responde: quanto entra, quanto gastei, quanto sobra. Princípios: anotar mais rápido que esquecer; nada depende de ler bem (palavra simples, **ícone com nome escrito**, cor nunca sozinha); menos é mais.
- Estado de um gasto tem palavra fixa e ícone: **Paga, Falta pagar, Vencida** (e Cancelada). Uma linha de gasto mostra nome, valor e a palavra; só quem falta pagar ganha o botão "Paguei"; o resto (editar, mover, cancelar, apagar) fica em "Opções". A confirmação do "Paguei" fica até o próximo gesto, com "Desfazer".
- Alvos de toque de 44 px; contraste 4,5:1; letras Normal/Grande/Maior (150%).

## O que olhar (capturas reais, pasta `docs/simulacoes/ux-ui-3/antes/`)
Leia com a ferramenta Read. Nome: `<combinação>__<estado>.png`. Combinações: `390-claro-normal`, `390-escuro-normal`, `390-claro-maior` (letra Maior), `360-claro-maior`.
1. `390-claro-normal__01-falta-pagar.png` — o quadro "Falta pagar" (1 vencida, 1 a vencer)
2. `390-claro-normal__02-paguei-confirmacao.png` — depois de tocar "Paguei" na Geladeira
3. `390-claro-normal__03-listas-abertas.png` — o mês com todas as listas por tipo abertas (as mesmas contas voltam a aparecer, agora com a palavra de estado)
4. `390-claro-normal__04-opcoes-menu.png` e `05-opcoes-mover.png` — menu "Opções" de uma linha, e o submenu "Mover para"
5. `390-claro-normal__06-parcelas.png` — aba Parcelas
6. `390-claro-normal__07-dados-cheios.png` — o mês com **10 contas a pagar a mais**, nome longo ("Conta de luz da casa da minha mãe, segunda via atrasada", R$ 12.345,67) e a sobra negativa
7. Letra Maior: `390-claro-maior__02`, `03`, `06`, `07`; celular pequeno: `360-claro-maior__07-dados-cheios.png`
8. Escuro: `390-escuro-normal__03-listas-abertas.png`, `04-opcoes-menu.png`, `07-dados-cheios.png`

**Ignore** o quadro bege "Você está vendo um exemplo" no topo (só existe no modo exemplo) e o valor dos números (de mentira).

## Fora do escopo
- Vitrine e login (congelados). O anotar rápido e a janela de gasto (rodada 2, já feita). O bloco "Quanto gastou de … a …?" e a ordem entre "Falta pagar" e "Anotar um gasto" (decisão do responsável, em aberto). O negócio, a conta, o PIN.
- **Não proponha função nova.** Vale: tirar, juntar, reordenar, renomear, mudar tamanho, peso, cor, espaçamento, texto, comportamento de controle existente.

## Como responder
Em português do Brasil, **no máximo 450 palavras**, só isto:

**Perfil:**
**Achados** (de 4 a 8, do mais grave ao menos grave), cada um numa linha:
`E<n> | imagem | gravidade 0–4 | o que vejo (evidência visível) | o que mudaria (sem função nova)`
Gravidade: 4 = impede a tarefa; 3 = atrapalha muita gente; 2 = incomoda; 1 = detalhe; 0 = observação.
**O que está bom e não deve mudar:** 2 a 3 itens.
**Uma pergunta que só pessoas reais responderiam:**

Regras: diga só o que você **vê**; não afirme como o código funciona (se suspeitar, escreva "suspeito:" e a razão). Abra de fato as imagens do tema escuro, da letra Maior e dos dados cheios antes de falar delas. Discorde do óbvio quando tiver motivo.
