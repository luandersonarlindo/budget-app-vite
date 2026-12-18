# Rodada 2 — anotar em segundos (2026-12-17)

**Telas:** o cartão "Anotar um gasto" (anotar rápido), a janela "Anotar gasto" (com detalhes, conta que repete, parcelas) e a janela "O que entrou no mês". **Fora:** vitrine e login (trava vazia).
**Antes:** `antes/` (36 capturas, 4 combinações, com toque) · **Depois:** `depois/` · **Regressão das outras telas:** `regressao/` · **Especialistas:** `especialistas/resumo-dos-8.md` · **Veredito:** `arbitragem.md`.

## O que mudou (12 itens aceitos pelas skills; detalhe na arbitragem)
- **Janela de gasto:** Cancelar e Salvar presos no pé; só os campos rolam. Era o achado mais grave (8 de 8; um deles deu gravidade 4): com erro, letra Maior ou 360 px, o Salvar saía da vista.
- **Anotar rápido:** o erro aparece logo abaixo do campo, com ícone e borda vermelha, dizendo o que faltou; a confirmação tem duas linhas ("Anotado: pão · R$ 12,50" / "em Mercado e comida") e o "✓" de texto virou ícone; o seletor de tipo ocupa a largura toda e ganha destaque quando o tipo foi um palpite; o microfone ganhou o nome "Falar".
- **Textos:** "Anotar com mais detalhes", "Anotar gasto", "Repete todo mês", "Quando foi (ou quando vence)", parcelas com a regra antes do campo ("Escreva o valor de uma parcela…"), erros curtos ("Falta o valor.") sem repetir o exemplo.
- **44 px no app inteiro:** botões `sm` e `lg` (40 → 44), seletores (36 → 44), caixas de marcar (16 → 20 px, área de 44), X das janelas (36 → 44). Isso fechou o achado A1 da rodada 0 também para Menu, botão da letra e "Opções".
- **Escuro:** o ícone do calendário deixou de sumir.
- "Valor" começa vazio (com "0,00" como dica) e as ajudas subiram de 12 para 14 px.

## Antes e depois (medido com toque, tela do mês)
| | Antes | Depois |
|---|---|---|
| Alvos < 44 px | Menu, letra, "Ver todos", "Onde anotar", 9 "Opções" | **nenhum** |
| Janela de gasto com erro e letra Maior, 360 px | Salvar fora da vista | Salvar visível |
| Erro do anotar vazio | embaixo do botão, texto de 2 linhas, campo sem sinal | junto do campo, ícone + borda, 1 linha |
| Confirmação de "Anotado" a 150% | 3 linhas, quebrando no nome do tipo | 2 linhas fixas |
| `detect`, contraste, lint, 200 testes | passam | passam |
| Telas fora do escopo (negócio, casa, sobre), 5 combinações | — | sem regressão visível (comparadas) |

## Honestidade
- Mexi em 6 componentes de base (`button`, `select`, `checkbox`, `dialog`, `field-error`, `MicButton`), então a rodada tocou o app todo. Comparei negócio, lista de meses e "Sobre" antes e depois: só ficaram 4 px mais altos. Mas **não revi cada tela** (conta, PIN e compartilhamento só na rodada 6).
- Dois pedidos dos especialistas foram **rejeitados por erro de fato**: leitor de tela não ouvir o erro (já era `role="alert"`) e bordas "fracas" no escuro (medem 3:1 e passam; subir para 4,5:1 é decisão de sistema).
- Pulei de novo a rodada de comentários cruzados (convergência alta). 
- Especialistas são modelos de linguagem lendo capturas; o que dizem sobre o que a pessoa faria é especulação.

## Para você decidir
1. **Tipo depois de anotar** (da rodada 1): o seletor volta a "Contas da casa"; 5 especialistas estranharam.
2. **"Conta fixa" → "Repete todo mês":** só nesta janela; o termo continua em outras telas e em `docs/requisitos.md`.
3. **Microfone com a palavra "Falar":** ocupa mais largura; dá para voltar ao ícone com nome só para leitor de tela.
4. Seguem abertas as decisões 1 a 4 da rodada 1.
