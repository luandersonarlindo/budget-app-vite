# Briefing — simulação 9 (Família, casal e sócios), 2026-11-20

Versão do app: igual à simulação 2 (commit 5b5707e; nenhuma mudança em `src/` desde então). Blocos 1 e 2 reaproveitados (`fases/1-problema.md` da sim. 5 e `fases/2-produto.md` da sim. 7). Bloco 3 novo: o que acontece quando duas pessoas tentam usar junto. Bloco 4: pontos fracos de uso compartilhado.

Fatos conferidos no código:
- Sem conta, login, convite ou sincronização; dados no `localStorage` do aparelho.
- "Restaurar cópia" usa `mergeImported` (`src/utils/importMerge.js`): item idêntico (ignorando ids) é pulado; mesmo nome com conteúdo diferente entra como "Nome (importado)"; não há mesclagem por despesa, nem propagação de exclusão ou edição.
- Despesas e receitas não têm campo de autor; não há divisão entre pessoas, acerto de contas, pró-labore ou comissão.
- Sem senha nem visão parcial.

Arquivos de fase: `fases/1-problema.md`, `fases/2-produto.md`, `fases/3-a-dois.md`, `fases/4-pontos-fracos.md`.
