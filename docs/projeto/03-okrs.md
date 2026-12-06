# OKR

2026-12-06 · PMBOK 7ª (domínio Medição)

Este documento registra só o **ciclo que já aconteceu**. Não há OKRs futuros: o responsável decidiu, em 2026-12-06, que por ora o projeto não precisa de novos sprints. Se isso mudar, os OKRs novos entram aqui.

**Como ler:** cada objetivo (O) é uma frase; cada resultado-chave (KR) tem uma meta e um resultado. A nota vai de 0,0 a 1,0, e perto de 0,7 já é um bom resultado.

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

**Nota média:** 0,66.

**Leitura:** a entrega técnica foi alta, mas a validação ficou em zero e o escopo cresceu demais. A resposta foi o enxugamento de 2026-12-05 e a regra do app enxuto.

## Números do fim do ciclo (06/12/2026)

Ficam como referência, caso um ciclo novo comece:

| Medida | Valor |
|---|---|
| Linhas de código sem testes (`src`, `server`, `api`) | 17.732 em 184 arquivos, antes da limpeza de código morto |
| Carregamento inicial compactado (JS principal) | 232 KB |
| Testes | 221 passando |
| Contraste | 96 de 96 pares de cor no WCAG AA |
| Custo mensal | R$ 0 |
| Pessoas reais que testaram | 0 |
