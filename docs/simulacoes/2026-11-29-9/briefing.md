# Briefing da simulação — 2026-12-04 (série 2, simulação 9: casal e sócios, proposta de compartilhamento)

**Versão do app:** produção (`main` `0b6f08e`), branch `simulacoes-usuarios`. O compartilhamento **não existe**: as Telas 1 a 5 descrevem uma proposta hipotética, montada a partir de RF-44 a RF-48 e das decisões D2 e D3 de `docs/requisitos.md`. O app não foi aberto no Docker nesta rodada, porque as telas avaliadas não existem; o que já existe foi conferido no código.

**O que já existe, conferido no código:**
- conta com e-mail e senha ou "Entrar com o Google" (`src/components/auth/AuthForms.jsx`);
- cópia automática criptografada, que vem desligada, e pessoa de confiança (`VaultCard.jsx`, `TrustedPeople.jsx`);
- PIN e "Sair rápido", desligados por padrão (`PinSettings.jsx`, `QuickExitButton.jsx`);
- "Acerto do mês" com "Quem pagou" em cada despesa, **num celular só** (`src/components/budget/SplitPanel.jsx`, `ExpenseList.jsx`).

**O que a proposta acrescenta (hipotético):** convite pelo WhatsApp (RF-45), parte "só minha" (RF-44), "quem lançou" leve em casa (RF-47), histórico que ninguém apaga no Negócio (RF-46), papéis no Negócio (RF-48) e regras de saída (sem requisito ainda; proposta desta rodada).

**Método:**
- As telas aparecem **uma por vez**; cada persona grava a resposta antes de abrir a seguinte.
- Todas as personas usam o app há **1 mês, sozinhas**, com a conta criada.
- Cada persona é uma pessoa só: a reação do parceiro, sócio ou parente é imaginada por ela. Por isso a linha "A OUTRA PESSOA ACEITARIA".

## Bloco 1 — Problema (Fase 1, sem citar o app)

(Em `fases/1-problema.md`.)

## Bloco 2 — As telas, uma por vez (Fase 2)

(Em `fases/2a-tela1.md` a `fases/2e-tela5.md`.)

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

(Em `fases/3-pontos-fracos.md`.)
