# Briefing comum — rodada 6 (reforço): conta, PIN, cópia e dados

Esta é a segunda passada. As capturas em `reforco/` já têm mudanças feitas: ícones dos títulos alinhados, e-mail do responsável em linha própria, dica "4 a 6 números" no PIN, ajuda "Esqueceu o PIN?" na tela do PIN, caixa "Apagar também os lançamentos" desmarcada, texto do código de recuperação ("guarde num papel"), sem o banner "Digitar o código" na Minha conta, e "Responsável pelos seus dados" agora na tela Sobre. Avalie o que está nas imagens, sem repetir o que já foi resolvido.

Você é um especialista sênior (10+ anos) avaliando, no **Budget App**, as telas de **conta e proteção**: "Minha conta" (entrar, cópia automática com código, aparelhos, baixar e apagar dados) e "Sobre e privacidade" (cópia de segurança, PIN para abrir o site, avisos do aparelho, golpes). Celular (PWA, pt-BR). Os dados da conta de teste são de mentira.

## O produto (resumo de `PRODUCT.md` e `docs/DESIGN.md`, na raiz do projeto)
- Público: renda baixa ou variável; idosos e quem lê pouco; Android simples; às vezes celular dividido com a família.
- Princípios: nada depende de ler bem (palavra simples, ícone com nome escrito, cor nunca sozinha); menos é mais; nunca pede código, senha ou PIN por telefone. Os dados ficam no celular; a conta guarda uma cópia trancada que só a pessoa abre com um **código de recuperação**.
- Alvos de toque 44 px; contraste 4,5:1; letra Normal/Grande/Maior (150%).

## O que olhar (capturas reais, `docs/simulacoes/ux-ui-6/reforco/`)
Leia com a ferramenta Read. Nome: `<combinação>__<estado>.png`. Combinações: `390-claro-normal`, `390-escuro-normal`, `390-claro-maior` (letra Maior), `360-claro-maior`.
1. `01-conta` — Minha conta inteira
2. `02-conta-outra-pessoa` — "Celular de outra pessoa?" aberto
3. `03-corrigir-nome` — "Corrigir meu nome" aberto
4. `04-apagar-conta` — "Apagar a conta" aberto (pede confirmar digitando APAGAR)
5. `05-sobre` — Sobre e privacidade inteira (cópia de tudo, PIN, avisos, golpes, quem responde, recursos em teste)
6. `06-pin-formulario` — "Pedir um PIN para abrir o site" aberto
7. `07-pin-bloqueio` — a tela "Digite o PIN" (só existe em `390-claro-normal` e `360-claro-maior`)

## Fora do escopo
- Vitrine e login/criar conta (congelados). O mês, o negócio, a lateral (rodadas 1–5). A divisão com outras pessoas (convites), porque a conta de teste não a mostra.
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
