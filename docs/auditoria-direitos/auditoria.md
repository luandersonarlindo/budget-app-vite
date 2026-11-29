# Plano de Auditoria Interna — Budget App

**Critério:** `PSI.md`, `SoA.md`, `legislacao.md` e `docs/requisitos.md`. **Versão:** 1.0 — 2026-11-28.
**Aprovada por:** Luanderson Arlindo de Oliveira. **Modelo:** Formandos.

## 1. Independência (limitação declarada)

Uma pessoa só desenvolve o projeto. Auditar o próprio trabalho é **ameaça de autorrevisão**. Medidas:
1. Evidência objetiva e reproduzível no lugar de julgamento próprio: `npm test` (129 testes; os 12 da API com banco
   rodam com `TEST_DATABASE_URL`), comandos contra a produção (`curl`, `npm audit`) e consultas ao banco.
2. Esta auditoria é **autoverificação de 1ª linha**, não de 3ª linha. Como no Formandos, a revisão de 2ª parte
   (colega, professor) ou de 3ª parte (advogado, certificadora, pentest) é exigida em três casos: certificação,
   disputa ou incidente relevante, ou o app passar a cobrar ou a compartilhar dados entre pessoas (RF-44 a RF-48).
   Ela não é condição para publicar (decisão da direção, 2026-11-28).

## 1a. Abordagens usadas

| Abordagem | Como se aplica aqui |
|---|---|
| Ao redor do computador | Compara entrada e saída sem olhar o código: `curl` na produção (401 sem sessão, `TERMS_REQUIRED`, cabeçalhos) e teste no navegador |
| Através do computador | Leitura de `server/auth.js`, `server/app.js` e `src/utils/vaultCrypto.js`: regras de acesso, aceite e criptografia |
| Com o computador | `psql` no banco (a tabela `vault` só tem `iv` e `ciphertext`), `npm audit`, `scripts/restore-check.sh` e `npm run contrast` |

## 2. Trilha de auditoria no banco

Tabela `auditoria` (`server/schema.sql`), escrita por `server/audit.js`:

| Ação | Quando |
|---|---|
| `codigo_recuperacao_criado` | Ligou a cópia ou trocou o código de recuperação |
| `codigo_aparelho_criado` | Gerou o código para outro aparelho |
| `codigo_usado` | Um aparelho destravou com o código de recuperação |
| `codigo_apagado` | O código de aparelho foi usado (e apagado) ou removido |
| `conta_apagada` | A pessoa apagou a conta (o registro fica só com o id) |

Guarda: id da conta, ação, detalhes técnicos (id do código) e data. **Sem** nome, e-mail ou lançamentos.
Retenção de 5 anos; limpeza manual registrada na tabela de achados abaixo.

## 3. Programa (o que auditar, quando, evidência)

| # | Objeto | Critério | Evidência | Frequência |
|---|---|---|---|---|
| A-01 | Login e cadastro | PSI N.01, SoA 8.5 | `server/auth.test.js`; cadastro sem aceite recusado (`TERMS_REQUIRED`); entrar antes de confirmar recusado | Por entrega |
| A-02 | Acesso às rotas | PSI N.01, SoA 5.15 | `server/app.test.js`: 401 sem sessão; cada pessoa só vê o próprio cofre e as próprias chaves | Por entrega |
| A-03 | Entrada e SQL | PSI N.03, SoA 8.25–8.28 | Zod em `server/schemas.js`; `grep -n "query(" server` sem texto montado | Por entrega |
| A-04 | Cabeçalhos | PSI N.03, SoA 8.9 | `curl -I` na prévia: CSP, HSTS, `X-Frame-Options`, `nosniff` | Por entrega |
| A-05 | Criptografia da cópia | SoA 8.12, 8.24 | `src/utils/vaultCrypto.test.js`; o cofre no banco não contém texto dos lançamentos | Por entrega |
| A-06 | Direitos do titular | `legislacao.md` | Exportação e exclusão (`server/app.test.js`); trilha `conta_apagada` | Trimestral |
| A-07 | Dependências | SoA 8.8 | `npm audit --omit=dev` sem alertas | Mensal |
| A-08 | Backup do banco (R-04) | SoA 8.13 | `scripts/backup.sh` diário + `scripts/restore-check.sh`: feito em 2026-11-28 (1 s, 8 tabelas, mesmas contagens do Neon) | Semestral (próximo até 2027-05-28) |

## 4. Registro de achados

| Data | Achado (evidência × critério) | Classificação | Correção (sintoma) | Ação corretiva (causa) | Status |
|---|---|---|---|---|---|
| 2026-11-28 | E-mails de confirmação não saíam: `/api/health?smtp=1` → `EAUTH 535`, usuário com `<` `>`; critério PSI N.01 (confirmação de e-mail) | Não conformidade | Variável corrigida na Vercel | Limpeza automática das variáveis de SMTP e diagnóstico mascarado (`server/mail.js`) | Fechado |
| 2026-11-28 | Prévia sem nenhuma variável (`/api/health` → `DATABASE_URL: false`); critério SoA 8.9 | Não conformidade | Variáveis criadas em Preview | Diagnóstico em `/api/health` que mostra só se cada variável existe | Fechado |
| 2026-11-28 | Restaurar a cópia do Neon num PostgreSQL comum falhava: opção `pg_attver` do Neon em cada coluna; critério SoA 8.13 | Não conformidade | Cópia só do esquema `public` | Restauração em SQL sem as linhas `pg_attver` (`scripts/restore-check.sh`); origem no nome do arquivo para a cópia local não sobrescrever a do Neon | Fechado |
| 2026-11-28 | `npm audit`: 5 alertas altos em dependências de build | Observação | `npm audit fix` (0 em produção) | Auditoria A-07 mensal | Fechado |
| 2026-11-28 | Ciclo 1: a rotina diária não copia o Neon. Não existe `.env` com `BACKUP_DATABASE_URL`, e só sai `budget-app-local-*.dump`. Critério: SoA 8.13, R-04 | Não conformidade | Cópia do Neon à mão | `.env` com `BACKUP_DATABASE_URL` (conexão direta, senha nova) e o serviço recriado em 2026-11-29. A cópia `budget-app-neon-2026-11-29.dump` restaurou em 1 s com as mesmas contagens (`scripts/restore-check.sh`) | Fechado (2026-11-29) |

## 5. Relatório

Cada ciclo gera: escopo, critério, amostra (comandos e saídas), achados na tabela acima, conclusão (conformidade e riscos
residuais) e aceite da direção. Sem relatório, a entrega não conta como auditada.

| Ciclo | Data | Relatório | Resultado |
|---|---|---|---|
| 1 | 2026-11-28 | [`relatorios/2026-11-28-ciclo-1.md`](relatorios/2026-11-28-ciclo-1.md) | 7 de 8 conformes; A-08 (backup do Neon) fechado em 2026-11-29 |
