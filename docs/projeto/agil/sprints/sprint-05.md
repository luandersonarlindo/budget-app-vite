# Sprint 05: voltar à essência (reconstituído)

**Período:** 05/12 (a partir das 14h) a 06/12/2026 · **Commits:** 37, mais 2 merges na `main` · **Reconstituído em:** 2026-12-06

## Meta (reconstituída)
Enxugar o app de volta para "quanto sobra" e "quanto lucrei", redesenhar a aparência e fechar as decisões D7 e D9.

## Entregue
- **Enxugamento** (`afc4835`, `1f09863`):
  - "Recursos em teste" desligados por padrão;
  - saíram metas, dívidas, "Ajudei ou emprestei" e o acerto do mês;
  - DAS e teto só para quem é MEI;
  - gráficos como barras simples dentro das telas.
- **Redesenho "A cédula"**, a vitrine refeita e as críticas do impeccable aplicadas. Merge `29db784`.
- **D9:** "Agora não" volta a oferecer a proteção a cada 30 dias.
- **D7 opção C:**
  - a chave é trocada quando alguém sai;
  - o código do convite é dito fora do WhatsApp;
  - um apagado não volta na junção;
  - teste de ponta a ponta com três aparelhos.
- Aceite do ciclo 1 da auditoria assinado; responsável pela LGPD registrado na PSI.
- Contraste medido (96 de 96 pares) e **572 linhas de código morto apagadas**.
- Merge `4945824`, com backup do Neon antes.
- Esta documentação de gestão.

## Revisão
O app voltou ao tamanho da essência, e as pendências de segurança do dividir foram resolvidas no código. Falta a revisão de fora (D7), e a tela nova do convite não foi vista rodando.

## Retrospectiva
- **Bem:** decisões tomadas com opções e recomendação, e registradas.
- **Bem:** testes de ponta a ponta com o banco pegaram um detalhe que os testes de unidade não pegavam.
- **Mal:** a tela do convite ficou sem ser vista no navegador (virou BL-02).
- **Mudou:** o item 5 do critério de pronto ("tela vista rodando") e o processo de sprints a partir do Sprint 06.
