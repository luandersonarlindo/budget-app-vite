# Governança e comunicação

2026-12-06 · PMBOK 6ª (comunicações) e 7ª (domínio Equipe)

## Quem decide o quê

| Assunto | Quem decide | Quem propõe |
|---|---|---|
| O que entra no app (escopo) | Responsável | IA de apoio, simulações e, depois do lançamento, pessoas reais |
| O que fazer primeiro | Responsável | IA de apoio recomenda |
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
| 2026-12-06 | Documentar a gestão com PMBOK híbrido (7ª + artefatos da 6ª), sprints reconstituídos e OKR | Escolha do responsável ao documentar o projeto |
| 2026-12-06 | Registrar só o que já aconteceu: sem sprints, OKRs nem backlog para a frente. O planejamento futuro que tinha sido criado (Sprint 06, OKRs do trimestre, backlog, issues, milestones e quadro no GitHub) foi desfeito no mesmo dia | O responsável avalia que, por ora, o projeto não precisa de mais sprints |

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
| Decisões e mudanças de escopo | Quando acontecem | [`../requisitos.md`](../requisitos.md) e o registro acima |
| Lições aprendidas | Quando aparecem | [Lições aprendidas](10-licoes-aprendidas.md) |
| Para quem usa o app | A cada mudança que afeta a pessoa | Página "Quem responde" (`/quem-responde`), Política e Termos |
