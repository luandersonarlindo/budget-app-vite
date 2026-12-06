# Governança e comunicação

2026-12-06 · PMBOK 6ª (comunicações) e 7ª (domínio Equipe)

## Quem decide o quê

| Assunto | Quem decide | Quem propõe |
|---|---|---|
| O que entra no app (escopo) | Responsável | IA de apoio, simulações e, depois do lançamento, pessoas reais |
| Prioridade do backlog e meta do sprint | Responsável (Product Owner) | IA de apoio recomenda |
| Como fazer (técnica) | IA de apoio, dentro das regras escritas | — |
| Merge na `main` (produção) | Responsável, sempre de forma explícita ("leva tudo para a main") | — |
| Segurança e LGPD (aceite de risco) | Responsável (direção) | Auditoria interna |
| Revisão de fora (D7, jurídica) | Responsável, pela regra do Formandos | — |

## Regras de trabalho em vigor

| Regra | Desde | Onde está |
|---|---|---|
| Trabalho só na `docker-local`; a `main` recebe merge só quando o responsável pede | 2026-11-29 | este documento |
| A `docker-local` não gera prévia na Vercel (o `prebuild` rodaria a migração no Neon de produção) | 2026-11-29 | `vercel.json` |
| Backup do Neon antes de todo merge na `main` | 2026-12-05 | [Qualidade](07-qualidade.md), item 10 |
| App enxuto: função nova só se o responsável decidir; vai para o "Mais" ou tira outra da tela | 2026-12-05 | [`../analise-essencia.md`](../analise-essencia.md) |
| Sem testes com pessoas reais até o lançamento | 2026-12-05 | [Termo](01-termo-de-abertura.md) |
| Revisão de 2ª ou 3ª parte só em certificação, disputa, incidente, cobrança ou compartilhamento de dados (regra do Formandos) | 2026-11-28 | [`../auditoria-direitos/auditoria.md`](../auditoria-direitos/auditoria.md) |
| Relatórios e textos em português do Brasil | — | — |

## Registro de decisões

As decisões de produto D1 a D9 estão em [`../requisitos.md`](../requisitos.md), seção "Decisões". Resumo:

| # | Decisão | Situação |
|---|---|---|
| D1 | Criptografia versus recuperação | Código de recuperação e pessoa de confiança (RF-43) |
| D2 | Rastro versus vigilância | Histórico no negócio; sem placar em casa |
| D3 | Parte privada | "Só meu" por padrão (RF-44) |
| D4 | Regra 50/20/30 | Rejeitada como padrão |
| D5 | Canal de aviso | Agenda e notificação local; WhatsApp pago fica de fora |
| D6 | Conta opcional | Substituída: o login é exigido desde 2026-11-28 |
| D7 | Revisão externa | Opção C: três pontos corrigidos em 2026-12-05; falta a revisão de 2ª parte |
| D8 | DAS do MEI | Volta mês a mês (RF-64) |
| D9 | Oferecer, não ligar | "Agora não" volta a cada 30 dias (2026-12-05) |

Decisões de gestão novas entram aqui, com data e motivo:

| Data | Decisão | Motivo |
|---|---|---|
| 2026-12-06 | PMBOK híbrido, Scrum solo de 2 semanas, OKR trimestral, pontos de Fibonacci, backlog em Markdown e no GitHub Projects | Escolhas do responsável ao documentar o projeto |
| 2026-12-06 | OKRs do trimestre: O1 lançar, O2 segurança, O3 custo e tamanho | Escolha do responsável; aprender com pessoas reais fica para depois do lançamento |

## Fluxo de branches e deploy

```
docker-local ──(trabalho, commits)──► docker-local (GitHub)
      │
      └─(pedido explícito do responsável + backup do Neon)──► merge em main ──► deploy na Vercel
                                                                               (prebuild roda a migração)
```

Merges na `main` até hoje: 11, de 2026-11-28 a 2026-12-06 (`git log --merges --first-parent main`).

## Comunicação

| O quê | Quando | Onde |
|---|---|---|
| Planejamento do sprint | Primeiro dia do sprint | `agil/sprints/sprint-NN.md` e milestone no GitHub |
| Andamento | Ao longo do sprint | Quadro no GitHub Projects |
| Revisão e retrospectiva | Último dia do sprint | `agil/sprints/sprint-NN.md` e [lições aprendidas](10-licoes-aprendidas.md) |
| Revisão dos OKRs | Meio e fim do trimestre | [OKRs](03-okrs.md) |
| Para quem usa o app | A cada mudança que afeta a pessoa | Página "Quem responde" (`/quem-responde`), Política e Termos |

## Quadro no GitHub

- Projeto ["Budget App — Sprints"](https://github.com/users/luandersonarlindo/projects/2), ligado ao repositório, com as colunas Backlog → Sprint → Fazendo → Revisão → Feito.
- Campos: Sprint, Pontos e OKR.
- Rótulos: `tipo:` (função, correção, documentação, segurança), `prioridade:` (P0, P1, P2), `módulo:` (casa, negócio, conta, dividir, infra, gestão, segurança).
- Milestones: "Sprint 06" a "Sprint 11", com a data de fim de cada sprint.
- Um milestone por sprint a partir do Sprint 06. Os sprints 00 a 05 ficam só no Markdown.
- **O repositório é público:** as issues não levam dados pessoais.
- Cada issue aponta para o item do [backlog](agil/backlog.md), e o item aponta de volta.
