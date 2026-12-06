# Termo de abertura do projeto

**Projeto:** Budget App ("Dinheiro da casa e do negócio")
**Responsável (patrocinador e gerente):** Luanderson Arlindo de Oliveira, pessoa física, também responsável pela LGPD
**Início:** 2026-03-27 (primeiro commit) · **Termo escrito em:** 2026-12-06, de forma retroativa
**Produção:** https://budget-app-vite-chi.vercel.app (ainda não lançado; só o responsável tem acesso)

## 1. Propósito

Ajudar quem nunca usou planilha nem app de banco a responder duas perguntas, rápido e sem conta de cabeça:

- **Casa:** quanto entra, quanto gastei, quanto sobra.
- **Negócio:** quanto vendi, quanto gastei, quanto lucrei.

## 2. Justificativa

- Pessoas com renda baixa ou variável não sabem se o dinheiro chega ao fim do mês.
- O pequeno negócio informal e o MEI misturam o dinheiro da casa com o do negócio e não sabem se estão lucrando.
- Os apps conhecidos usam termos de finanças ("receita", "fluxo de caixa"), pedem conta e dados bancários e são difíceis para quem lê pouco ou tem mais idade.

Detalhes do público e dos princípios: [`../../PRODUCT.md`](../../PRODUCT.md).

## 3. Objetivos

| Objetivo | Como medir |
|---|---|
| Anotar um gasto em segundos | No máximo 2 toques, do abrir o app até o "Gasto anotado" (meta do [OKR O1](03-okrs.md)) |
| Bater o olho e entender quanto sobra | A primeira coisa na tela do mês é "Sobra no mês" |
| A pessoa continuar anotando no mês seguinte | Retenção de 30 dias, medida depois do lançamento ([teste 2](../validacao/roteiro.md)) |
| Os dados serem da pessoa | Funciona sem internet; a cópia na conta é trancada no aparelho; tudo pode ser baixado e apagado |

## 4. Escopo em alto nível

**Dentro:** casa (meses, tipos de gasto, contas, parcelas), negócio (períodos, fechar o dia, fiado, lucro, DAS e teto do MEI), conta com cópia criptografada, vitrine e páginas legais, PWA instalável, acessibilidade.

**Fora:** mover dinheiro, pedir dados bancários, conectar com banco (Open Finance), calcular impostos, enviar algo à Receita Federal.

Detalhe na [EAP](04-escopo-e-eap.md).

## 5. Premissas

- O responsável tem tempo para trabalhar em sprints de 2 semanas.
- Os planos grátis da Vercel e do Neon atendem até o lançamento ([custos](09-recursos-e-custos.md)).
- As simulações com personas sintéticas são um ponto de partida, **não prova** ([`../requisitos.md`](../requisitos.md), "Como ler").

## 6. Restrições

- Uma pessoa só desenvolve, revisa e decide ([riscos do projeto](06-riscos-do-projeto.md), P-01).
- **App enxuto (desde 2026-12-05):** função nova só entra se o responsável decidir, e vai para o "Mais" ou tira outra da tela.
- **Sem testes com pessoas reais até o lançamento.**
- A `main` é a produção e só recebe merge quando o responsável pede ([governança](08-governanca-e-comunicacao.md)).
- O plano Hobby da Vercel é para uso pessoal e não comercial.

## 7. Critérios de sucesso do projeto

1. Lançamento com a lista "pronto para lançar" 100% cumprida ([OKR O1](03-okrs.md)).
2. Nenhum incidente de dados e a revisão de fora (D7) assinada antes de ligar o dividir ([OKR O2](03-okrs.md)).
3. Custo mensal sob controle e o app sem crescer sem decisão ([OKR O3](03-okrs.md)).
4. Depois do lançamento: pessoas reais conseguem anotar um gasto sozinhas ([`../validacao/roteiro.md`](../validacao/roteiro.md)).

## 8. Marcos principais

Ver [cronograma e marcos](05-cronograma-e-marcos.md).

## 9. Aprovação

**Aprovado por:** Luanderson Arlindo de Oliveira · data: 06/12/2026
