# Sprint 03: das fases A a C à produção (reconstituído)

**Período:** 24 a 30/11/2026 (trabalho de 27 a 30/11) · **Commits:** 74, mais 9 merges na `main` · **Reconstituído em:** 2026-12-06

## Meta (reconstituída)
Entregar as fases A a C dos requisitos e pôr o app em produção, com conta, cópia criptografada e LGPD.

## Entregue
- **Fases A a C (27/11):**
  - contraste, botões maiores, 4 tamanhos de letra e modo escuro com nome;
  - primeira tela simples;
  - mês novo automático e lembrete na agenda;
  - PWA sem internet e com avisos locais;
  - fechar o dia;
  - parcelas;
  - PIN;
  - cópia com senha;
  - resumo da semana no WhatsApp.
- **Produção na Vercel (28/11):**
  - API em Hono, Postgres no Neon, login com Better Auth (Google e e-mail);
  - cofre criptografado de ponta a ponta e aparelhos ligados;
  - baixar e apagar a conta;
  - pessoa de confiança (RF-43).
- **LGPD e segurança:** Política, Termos, canal do DPO, trilha de auditoria, PSI, SoA, matriz de riscos e o ciclo 1 da auditoria interna.
- **Design no modelo do Formandos**, em 3 etapas: tokens de cor, padrões de tela e formulários em diálogo. Script de contraste.
- **Backup diário** com restauração testada; corrigido em 29/11 para copiar o Neon.
- **Série 2:** plano e simulações 1 a 6 (29 e 30/11).
- Decisões: login obrigatório (RNF-09 substituído) e DAS retirado (RF-22).

## Revisão
O maior salto do projeto: do app só no aparelho para um serviço com conta e banco em 4 dias. Ficaram adiados a revisão externa e os testes de PWA no celular, que precisam de HTTPS.

## Retrospectiva
- **Bem:** plano de deploy por etapas ([`../../../plano-deploy.md`](../../../plano-deploy.md)); segurança e LGPD escritas junto com o código.
- **Mal:** o backup não copiava o Neon por falta do `.env`, e isso só foi visto na auditoria.
- **Mal:** muitos merges na `main` no mesmo dia (9).
- **Mudou:** desde 29/11, trabalho só na `docker-local`, e a `main` só recebe merge a pedido.
