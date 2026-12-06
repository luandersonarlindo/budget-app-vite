# OKRs

2026-12-06 · escolhidos pelo responsável · horizonte: **trimestre de 07/12/2026 a 28/02/2027**, Sprints 06 a 11

**Como funciona:**
- Cada objetivo (O) é uma frase qualitativa. Cada resultado-chave (KR) é um número com linha de base e meta.
- A nota de cada KR vai de 0,0 a 1,0. Uma nota perto de 0,7 é um bom resultado.
- A revisão é no meio do trimestre (fim do Sprint 08, 17/01/2027) e no fim (fim do Sprint 11, 28/02/2027).
- Cada sprint persegue pelo menos um KR, e todo item do [backlog](agil/backlog.md) diz qual KR ajuda.

## O1. Lançar o app enxuto com confiança

| KR | Linha de base (06/12) | Meta | Como medir |
|---|---|---|---|
| KR1.1 Lista "pronto para lançar" cumprida | Não existe | 100% | A lista que será escrita no Sprint 06 (BL-01), item por item |
| KR1.2 Toques para anotar um gasto, do abrir o app até "Gasto anotado" | A medir (BL-08) | ≤ 2 toques e digitar | Contagem no celular, no caminho mais curto |
| KR1.3 Erros P0 em aberto | 0 | 0 no dia do lançamento | Issues com o rótulo `prioridade: P0` |
| KR1.4 Data de lançamento marcada e cumprida | Sem data | Marcada até 03/01/2027 e cumprida | [Cronograma](05-cronograma-e-marcos.md) |

## O2. Mostrar que a segurança se sustenta

| KR | Linha de base (06/12) | Meta | Como medir |
|---|---|---|---|
| KR2.1 Revisão de 2ª parte da D7 assinada | Não feita (D7 opção C já aplicada no código) | Resumo de 1 página assinado | Arquivo em `../auditoria-direitos/relatorios/` |
| KR2.2 Teste de restauração do backup do Neon | Último em 2026-11-29 | 1 por mês (3 no trimestre) | `scripts/restore-check.sh`, registrado no sprint |
| KR2.3 Incidentes com dados de pessoas | 0 | 0 | Registro de incidentes ([auditoria](../auditoria-direitos/auditoria.md)) |
| KR2.4 Riscos altos revistos (R-05, R-09, R-13) | Revistos em 2026-11-28 | Revistos com ação nova ou aceite registrado | [`../auditoria-direitos/riscos.md`](../auditoria-direitos/riscos.md) |

## O3. Manter o custo e o tamanho sob controle

| KR | Linha de base (06/12) | Meta | Como medir |
|---|---|---|---|
| KR3.1 Custo mensal até o lançamento | R$ 0 (planos grátis) | R$ 0, com a estimativa para mil usuários escrita | [Recursos e custos](09-recursos-e-custos.md) |
| KR3.2 Linhas de código (sem testes) em `src`, `server` e `api` | 17.732 em 184 arquivos | No máximo +10% (19.500) sem decisão registrada | Script de tamanho (BL-10) |
| KR3.3 Carregamento inicial (JS principal, compactado) | 232 KB | ≤ 240 KB | `gzip` do `dist/assets/index-*.js` depois do build (BL-10) |

## Fora deste trimestre, de propósito

- **Aprender com pessoas reais** (testes do [roteiro de validação](../validacao/roteiro.md)): começa depois do lançamento, pela regra do app enxuto. Deve virar o O1 do trimestre seguinte.

---

## OKR retroativo: 17/11 a 06/12/2026 (Sprints 02 a 05)

Este OKR **não foi escrito na época**. Ele foi reconstituído em 2026-12-06 para dar a nota do que aconteceu.

**O. Sair de um protótipo para um app em produção, guiado por requisitos**

| KR | Meta reconstituída | Resultado | Nota |
|---|---|---|---|
| Requisitos levantados a partir de simulações | Um documento com prioridades | 64 RF, 16 RNF e as decisões D1 a D9 em [`../requisitos.md`](../requisitos.md), a partir de 20 simulações | 1,0 |
| App em produção com conta e cópia criptografada | No ar | No ar desde 2026-11-28 ([`../plano-deploy.md`](../plano-deploy.md)) | 1,0 |
| Auditoria interna de segurança e LGPD | 1 ciclo com relatório | Ciclo 1 com 8 itens conformes e aceite assinado | 1,0 |
| Pessoas reais testando | Pelo menos 1 teste | 0 (decidido adiar até o lançamento) | 0,0 |
| Tamanho sob controle | — | O código cresceu 4,6×, a maior parte por pedidos de 1 a 3 personas, e foi preciso enxugar ([`../analise-essencia.md`](../analise-essencia.md)) | 0,3 |

**Leitura:** a entrega técnica foi alta, mas a validação ficou em zero e o escopo cresceu demais. Isso explica os objetivos O1 e O3 deste trimestre e a regra do app enxuto.
