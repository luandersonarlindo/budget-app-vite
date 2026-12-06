# Política de Segurança da Informação (PSI) — Budget App

**Controlador:** Luanderson Arlindo de Oliveira (pessoa física, responsável formal pela LGPD; decidido em 2026-11-28 e confirmado em 2026-12-05, RNF-15)
**Aprovada por (direção):** Luanderson Arlindo de Oliveira
**Versão:** 1.0 — **Vigência desde:** 2026-11-28 — **Revisão:** anual ou após incidente relevante
**DPO / canal do titular:** companysexteto@gmail.com

> Hierarquia: esta Política diz **o quê**. As Normas (`SoA.md`, `legislacao.md`) trazem as regras obrigatórias; os
> Procedimentos explicam **como** (README, `server/migrate.mjs`, testes); as Diretrizes são recomendações.
> Exceções são formais, com prazo e aceite da direção.

## 1. Objetivo e escopo

Proteger os dados tratados no Budget App contra acesso indevido, alteração indevida e indisponibilidade: os dados de conta
(nome, e-mail, sessões) e a cópia automática dos lançamentos de casa e do negócio. Vale para o responsável, colaboradores
futuros e prestadores (Vercel, Neon, Google).

**Decisão de arquitetura que reduz o risco:** os lançamentos ficam no aparelho. Na cópia automática, eles são criptografados
no aparelho (AES-GCM 256) com uma chave que o servidor não tem. O servidor guarda só o pacote cifrado e a chave embrulhada
por um código que só a pessoa conhece (PBKDF2-SHA-256, 310 mil iterações).

## 2. Princípios

| Princípio | O que significa aqui | Onde vive no projeto |
|---|---|---|
| Confidencialidade | Só a própria pessoa lê seus lançamentos | Criptografia de ponta a ponta (`src/utils/vaultCrypto.js`); sessão exigida em toda rota (`server/app.js`); lançamentos do aparelho escondidos de outra conta (`AuthGate`, `OtherAccountScreen`) |
| Integridade | Dado não muda sem permissão | Zod em toda rota (`server/schemas.js`); SQL parametrizado; versão do cofre contra sobrescrita (409); AES-GCM detecta alteração |
| Disponibilidade | Acesso quando preciso | App funciona sem internet (service worker); cópia na conta; hospedagem gerenciada (Vercel + Neon); backup diário do banco com restauração testada (`scripts/backup.sh`, `scripts/restore-check.sh`) |
| Autenticidade | A origem é quem diz ser | Confirmação de e-mail obrigatória; Google OAuth; origens confiáveis (`server/auth.js`) |
| Não repúdio | Quem fez não nega | Trilha `auditoria` (`server/audit.js`) |

## 3. Papéis e responsabilidades (RACI resumido)

| Atividade | Direção | DPO | Desenvolvimento |
|---|---|---|---|
| Aprovar PSI e aceitar risco residual | **A** | C | R |
| Implementar controles e testes | A | C | **R** |
| Atender direitos do titular | A | **R** | R |
| Responder à ANPD | A | **R** | C |

**Acúmulo declarado:** hoje todos os papéis estão com a mesma pessoa. Auditoria independente não pode ser feita por quem
desenvolveu (ver `auditoria.md`).

## 4. Normas (regras obrigatórias)

- **N.01 — Controle de acesso:** senha de pelo menos 8 caracteres; e-mail confirmado antes do primeiro login; sessão de
  7 dias; limite de tentativas no login, cadastro e recuperação de senha; apagar a conta encerra todas as sessões.
- **N.02 — Dados e privacidade:** coletar o mínimo (nome e e-mail); nunca pedir CPF nem dados bancários; lançamentos só
  sobem criptografados no aparelho; segredos só em variáveis de ambiente, nunca no repositório (`.env*` no `.gitignore`).
- **N.03 — Operação segura:** cabeçalhos de segurança (`vercel.json`: CSP, HSTS, `X-Frame-Options`, `nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, COOP); `npm audit` sem alerta de produção antes de cada entrega; testes antes
  do build (`.github/workflows`); migração só pela conexão direta (`server/migrate.mjs`).
- **N.04 — Incidentes:** comunicar à direção em até 24 h; registrar a causa raiz (ação corretiva), não só o sintoma;
  avaliar comunicação à ANPD e aos titulares (LGPD, arts. 48 e 50).

## 5. Procedimentos (como fazer)

- Deploy e migrações: `server/migrate.mjs` (no `prebuild`), conforme o README.
- Evidência de funcionamento: `npm test` (Vitest; com `TEST_DATABASE_URL`, também os testes da API com banco).
- Apagar conta: `server/account.js` (transação + auditoria).

## 6. Diretrizes (recomendado)

- Revisar a SoA a cada entrega relevante.
- Pedir revisão de segurança por outra pessoa nos casos de `auditoria.md` §1: certificação, disputa ou incidente, cobrança ou compartilhamento de dados entre pessoas.
- Renovar a senha do banco e a senha de app do e-mail sempre que forem vistas fora do painel do provedor.

## 7. Exceções formais

| # | Exceção | Motivo | Prazo | Aceite |
|---|---|---|---|---|
| E-01 | SMTP pelo Gmail com senha de app | Sem provedor de e-mail transacional nem domínio próprio | Reavaliar com domínio próprio | Direção, 2026-11-28 |
| E-02 | Credenciais do banco (Neon) criadas na fase de testes | Ambiente ainda de teste | ✅ Encerrada: senha renovada e trocada na Vercel em 2026-11-28 | Direção, 2026-11-28 |
| E-03 | 6 alertas do `npm audit` na ferramenta `shadcn` (só desenvolvimento) | A correção exige a versão 4, que muda o uso | Próxima atualização de componentes | Direção, 2026-11-28 |

## 8. Descumprimento e revisão

Descumprimento por colaborador ou prestador gera advertência e, se repetir, encerramento do acesso. Esta PSI é revista
anualmente ou após incidente relevante, mudança na lei ou na arquitetura.
