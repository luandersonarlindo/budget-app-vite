# Riscos do projeto

2026-12-06 · PMBOK 6ª (riscos) e 7ª (domínio Incerteza)

Esta matriz traz os riscos de **gestão** do projeto. Os riscos de **segurança e dados** (R-01 a R-15) ficam em [`../auditoria-direitos/riscos.md`](../auditoria-direitos/riscos.md), e os dois usam a mesma escala.

**Método:** escore = probabilidade × impacto (1 a 3 cada): 1–2 baixo, 3–4 médio, 6–9 alto.
**Tratamento:** aceitar, transferir, mitigar ou evitar. **Revisão:** na retrospectiva de cada sprint.

| # | Risco | P | I | Escore | Tratamento | Resposta | Dono |
|---|---|---|---|---|---|---|---|
| P-01 | **Fator ônibus:** só uma pessoa sabe tudo | 3 | 3 | 9 **alto** | Mitigar | Tudo escrito: esta pasta, `requisitos.md`, `Gia do projeto.md`, README, testes como documentação. Código aberto | Responsável |
| P-02 | **Crescer de novo sem decisão** (o que já aconteceu: 4,6× em 3 semanas) | 2 | 3 | 6 **alto** | Mitigar | Regra do app enxuto; KR3.2 com teto de linhas; pergunta "serve à essência?" no backlog | Responsável |
| P-03 | **Decidir pelas simulações**, que não são pessoas reais | 2 | 3 | 6 **alto** | Mitigar | Personas marcadas como especulação; testes reais logo depois do lançamento ([roteiro](../validacao/roteiro.md)) | Responsável |
| P-04 | **Ninguém usar** depois do lançamento | 2 | 3 | 6 **alto** | Aceitar por ora | O lançamento é o teste; medir a retenção de 30 dias; ajustar no trimestre seguinte | Responsável |
| P-05 | **Plano grátis da Vercel** é para uso não comercial e tem limites | 2 | 2 | 4 médio | Mitigar | Conferir limites antes do lançamento (BL-06); estimativa para mil usuários (BL-07) | Responsável |
| P-06 | **Neon grátis** dorme sem uso e tem limite de armazenamento | 2 | 2 | 4 médio | Aceitar | Primeira sincronização do dia mais lenta; o app abre sem internet; monitorar o tamanho | Responsável |
| P-07 | **Pausa longa** no projeto (como julho a novembro de 2026) | 2 | 2 | 4 médio | Mitigar | Sprints curtos com meta pequena; o roteiro diz onde parou | Responsável |
| P-08 | **Revisor de fora não encontrado** para a D7 | 2 | 2 | 4 médio | Mitigar | O dividir continua desligado até a revisão; não bloqueia o lançamento do resto | Responsável |
| P-09 | **Autorrevisão** do próprio trabalho | 3 | 2 | 6 **alto** | Mitigar | Mesmo risco que o R-13: critério de pronto objetivo ([07](07-qualidade.md)), auditoria com evidências, 2ª parte quando houver gatilho | Responsável |
| P-10 | **Backup só roda com o computador ligado** | 2 | 2 | 4 médio | Mitigar | Teste de restauração mensal (KR2.2); conferir a data do último arquivo em cada sprint | Responsável |
| P-11 | **Dependência da IA de apoio** para escrever código | 2 | 2 | 4 médio | Aceitar | A IA propõe e o responsável decide; as regras estão escritas; o código é revisado pelos testes | Responsável |

## Leituras

- **Maiores escores:** P-01 (fator ônibus), P-02 (crescer sem decisão), P-03 (decidir por simulações), P-04 (ninguém usar) e P-09 (autorrevisão).
- P-02 e P-03 já aconteceram uma vez, e a resposta foi o enxugamento de 2026-12-05 ([`../analise-essencia.md`](../analise-essencia.md)).
- P-04 só se mede depois do lançamento.
