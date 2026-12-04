# Briefing da simulação — 2026-12-04 (série 2, simulação 10: o que falta)

**Versão do app:** produção (`main` `0b6f08e`), branch `simulacoes-usuarios`. É a mesma versão da simulação 1 desta série; o bloco Produto (`fases/2a-app-hoje.md`) é o dela, conferido de novo no código.

**Os 8 requisitos, conferidos no código em 2026-12-04:**
- **RF-07:** não existe modo de teste; a vitrine (`src/components/showcase/Showcase.jsx`) só mostra uma ilustração ("Exemplo de um mês no Budget App").
- **RF-09:** os tipos padrão são Essencial (50%), Reserva (20%) e Lazer (30%) (`src/utils/defaultCategories.js`); "Contas da casa" aparece só na descrição do Essencial.
- **RF-16 e RF-17:** não existem.
- **RF-18:** "Quem me deve" existe só no Negócio.
- **RF-21:** a importação aceita CSV do Nubank e do Inter (`src/utils/bankStatement.js`), com uma frase de ajuda (`StatementImport.jsx`); sem passo a passo, Itaú nem OFX.
- **RF-37:** não há uma regra única; os textos de cópia estão em "Minha conta", em "Sobre" e na faixa do topo.
- **RF-38:** existe "Apagar a conta" (`AccountSections.jsx`); não há a página "Como conferir" nem "Apagar os dados deste aparelho".

**Método:** o que faltou é perguntado **antes** da lista (Fase 2). As Listas A e B vêm depois, com a ordem alternada entre personas ímpares e pares. O app não foi aberto no Docker nesta rodada: a versão é a mesma da simulação 1, e os itens avaliados não existem.

## Bloco 1 — Problema (Fase 1)
(Em `fases/1-problema.md`, igual ao da simulação 1.)

## Bloco 2 — O app de hoje e as listas (Fase 2)
(Em `fases/2a-app-hoje.md`, `fases/2b-lista-A.md` e `fases/2c-lista-B.md`.)

## Bloco 3 — Pontos fracos e escolha (Fase 3)
(Em `fases/3-escolha.md`.)

## Errata (descoberta na síntese)

O bloco do produto, herdado da simulação 1, **não cita o "Baixar planilha (Excel)"** do menu "Cópia e planilha" (`src/components/budget/BudgetListView.jsx`, `BusinessModule.jsx`). O mesmo vale para o briefing da simulação 1. Ver "Limitações" no relatório.
