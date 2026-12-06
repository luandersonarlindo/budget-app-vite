# Qualidade

2026-12-06 · PMBOK 6ª (qualidade) e 7ª (domínio Entrega)

## Critério de pronto (Definition of Done)

Um item do backlog só está **pronto** quando cumpre tudo o que vale para ele:

| # | Critério | Como conferir |
|---|---|---|
| 1 | Os testes passam, também os que usam o banco | `TEST_DATABASE_URL=postgres://budget:budget@localhost:5435/budget npm test` (o Docker com o `db` precisa estar ligado) |
| 2 | Lint sem erros no app | `npx eslint src server api scripts` |
| 3 | O build fecha | `npm run build` (ou `npx vite build` sem a migração) |
| 4 | Regra nova tem teste | Função pura em `src/utils/*.test.js` ou rota em `server/*.test.js` |
| 5 | Tela nova ou mudada foi vista rodando | No navegador, com letra grande e tema escuro; com as skills de UI quando a mudança for de design |
| 6 | Contraste continua passando | `npm run contrast` (96 pares, WCAG AA, nos dois temas) |
| 7 | Texto em palavras do dia a dia | Voz do [`../../PRODUCT.md`](../../PRODUCT.md): "Anotar", "Quanto sobra", sem termo de finanças |
| 8 | Documentação atualizada | `requisitos.md` (situação do RF), README ou Gia quando a estrutura muda |
| 9 | Commit na `docker-local`, com mensagem clara | `git log` |
| 10 | Antes de qualquer merge na `main`: backup do Neon | `docker compose exec -T backup sh /backup.sh /backups` |

Quando um critério não puder ser cumprido (por exemplo, a tela não foi vista rodando), isso é **dito na revisão do sprint** e o item não é dado como pronto.

## Critério de pronto para começar (Definition of Ready)

Ver o [processo ágil](agil/processo.md#critério-de-pronto-para-começar).

## Garantia da qualidade (como o processo cuida da qualidade)

| Prática | Onde |
|---|---|
| Testes automáticos: 221 em 33 arquivos (2026-12-06), incluindo o fluxo de dividir de ponta a ponta com o banco | `src/**/*.test.js`, `server/*.test.js` |
| Auditoria interna de segurança e LGPD por ciclos | [`../auditoria-direitos/auditoria.md`](../auditoria-direitos/auditoria.md) |
| Revisão de 2ª parte nos casos previstos (D7) | [`../requisitos.md`](../requisitos.md), D7 |
| Design com regras escritas | [`../DESIGN.md`](../DESIGN.md) |
| Análise de código morto quando o app encolhe | Feita em 2026-12-06 (572 linhas apagadas) |

## Controle da qualidade (medições)

| Medida | Hoje (2026-12-06) | Meta |
|---|---|---|
| Testes passando | 221 de 221 | 100% |
| Erros de lint no app | 0 | 0 |
| Pares de cor com contraste AA | 96 de 96 | 100% |
| Carregamento inicial compactado | 232 KB | ≤ 240 KB (KR3.3) |
| Erros P0 abertos | 0 | 0 (KR1.3) |
