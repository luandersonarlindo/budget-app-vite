# Declaração de Aplicabilidade (SoA) — Budget App

**Referência:** ISO/IEC 27002:2022 (93 controles: 37 organizacionais, 8 de pessoas, 14 físicos e 34 tecnológicos).
**Versão:** 1.0 — 2026-11-28. **Aprovada por:** Luanderson Arlindo de Oliveira (direção). **Modelo:** SoA do Formandos.

> A SoA lista o que se aplica e **justifica cada exclusão**. Legenda: ✅ aplicável (com evidência) · 🔶 parcial ou
> planejado · ❌ fora de escopo (com justificativa). Projeto de uma pessoa só: controles de segregação e de estrutura
> física não se aplicam; a compensação é teste automatizado e evidência versionada.

## 5.x — Organizacionais (37)

| # | Controle | Status | Evidência / justificativa |
|---|---|---|---|
| 5.1 | Políticas de segurança | ✅ | `PSI.md` v1.0 |
| 5.2 | Papéis e responsabilidades | 🔶 | RACI na PSI; acúmulo em uma pessoa declarado |
| 5.3 | Segregação de funções | ❌ | Inaplicável (uma pessoa). Compensação: testes e revisão do código aberto |
| 5.5–5.6 | Contato com autoridades e grupos | 🔶 | DPO e ANPD em `legislacao.md`; sem grupo setorial |
| 5.9–5.11 | Inventário, uso e devolução de ativos | 🔶 | Ativos: repositório, Vercel, Neon, Google Cloud, Gmail; sem planilha formal |
| 5.12–5.13 | Classificação e rotulagem | 🔶 | Implícita: lançamentos = confidencial (cifrados); conta = interno; sem tabela formal |
| 5.14 | Transferência de informação | ✅ | Só HTTPS; cópia cifrada no aparelho; e-mails só com link de validade curta |
| 5.15–5.18 | Acesso, identidade, autenticação, direitos | ✅ | Better Auth (`server/auth.js`); `requireUser` em toda rota; e-mail confirmado; senha mínima de 8 |
| 5.19–5.23 | Fornecedores e nuvem | 🔶 | Termos da Vercel, Neon e Google aceitos; sem acordo de tratamento de dados dedicado |
| 5.24–5.28 | Incidentes (planejar, avaliar, responder, aprender, evidência) | 🔶 | N.04 da PSI; logs `[api]`, `[auth]`, `[mail]` na Function; trilha `auditoria`; sem simulado |
| 5.29–5.30 | Continuidade e prontidão de TIC | 🔶 | App funciona sem internet; cópia na conta; sem RTO/RPO escritos para o banco (risco R-04) |
| 5.31–5.34 | Requisitos legais, PI, registros, privacidade | ✅ | `legislacao.md`; `/privacidade` e `/termos`; atribuição Freepik; exportar e apagar conta |
| 5.35 | Revisão independente | 🔶 | `auditoria.md`: autorrevisão declarada e ciclo 1 feito (`relatorios/2026-11-28-ciclo-1.md`); 2ª ou 3ª parte só nos casos do §1 |
| 5.36–5.37 | Conformidade e procedimentos documentados | ✅ | README, `docs/plano-deploy.md`, `docs/requisitos.md`, Guia do projeto |
| demais 5.x | Inteligência de ameaças, segurança na gestão de projetos | ❌ | Sem estrutura; risco aceito e registrado |

## 6.x — Pessoas (8)

| # | Controle | Status | Evidência / justificativa |
|---|---|---|---|
| 6.1–6.2 | Seleção, termos e condições | ❌ | Sem colaboradores; aplicar ao contratar |
| 6.3 | Conscientização | 🔶 | Aviso antigolpe para quem usa (`/privacidade`, e-mails, Sobre); sem programa interno |
| 6.4–6.7 | Disciplinar, desligamento, confidencialidade, teletrabalho | ❌ | Sem equipe |
| 6.8 | Relato de eventos | 🔶 | Canal do DPO; issues no GitHub |

## 7.x — Físicos (14)

| # | Controle | Status | Evidência / justificativa |
|---|---|---|---|
| 7.1–7.6 | Perímetro, entrada, escritório, ameaças físicas | ❌ | Sem sede; datacenter dos provedores |
| 7.7–7.10 | Mesa limpa, mídias, equipamentos | 🔶 | Ativo físico = computador de desenvolvimento: exigir disco criptografado e bloqueio de tela (a formalizar) |
| 7.11–7.14 | Utilidades, cabeamento, manutenção, descarte | ❌ | Dos provedores de nuvem |

## 8.x — Tecnológicos (34)

| # | Controle | Status | Evidência / justificativa |
|---|---|---|---|
| 8.1 | Dispositivos do usuário | ✅ | Lançamentos no aparelho; PIN opcional; "Sair rápido"; "Celular de outra pessoa?" apaga os lançamentos do aparelho; outra conta não vê os lançamentos |
| 8.2–8.4 | Acesso privilegiado, restrição, código-fonte | ✅ | Não há papel de administrador no app; banco só pelas variáveis da Vercel; repositório com acesso controlado |
| 8.5 | Autenticação segura | ✅ | Better Auth: senha embaralhada, confirmação de e-mail, limite de tentativas (`rateLimit` no banco), Google só em produção, origens somadas |
| 8.6 | Gestão de capacidade | 🔶 | Planos gratuitos da Vercel e do Neon; cofre limitado a 2 MB por pessoa |
| 8.7 | Proteção contra malware | ❌ | Sem upload de arquivo para o servidor |
| 8.8 | Vulnerabilidades técnicas | ✅ | `npm audit` em 2026-11-28: 0 alertas em produção depois de `npm audit fix`; 6 só no `shadcn` (desenvolvimento), exceção E-03 |
| 8.9 | Configuração | ✅ | `vercel.json` (cabeçalhos, cache, rotas); variáveis fora do repositório |
| 8.10 | Eliminação de informação | ✅ | Apagar a conta (transação, cascata); apagar os lançamentos do aparelho |
| 8.11 | Mascaramento | ✅ | Diagnóstico (`/api/health`) mostra só se a variável existe; SMTP mascarado; exportação sem tokens nem chave aberta |
| 8.12 | Prevenção de vazamento | ✅ | Lançamentos nunca saem em texto: criptografia de ponta a ponta |
| 8.13–8.14 | Backup e redundância | ✅ | Banco: `scripts/backup.sh` diário com 30 dias de guarda e restauração testada (`scripts/restore-check.sh`, 2026-11-28). Lançamentos: aparelho + cópia na conta + arquivo. Achado do ciclo 1 (rotina sem o Neon) fechado em 2026-11-29: cópia diária do Neon com restauração testada |
| 8.15–8.17 | Registro, monitoramento, relógio | 🔶 | Logs da Function; `auditoria`; sem alerta automático |
| 8.18–8.19 | Utilitários privilegiados e instalação de software | ❌ | Sem servidor próprio (Functions gerenciadas) |
| 8.20–8.22 | Redes e segregação | ✅ | HTTPS de ponta a ponta; `sslmode=verify-full` no Neon; banco local no Docker separado do Neon |
| 8.23 | Filtragem web | ❌ | Fora de escopo |
| 8.24 | Criptografia | ✅ | AES-GCM 256 e PBKDF2-SHA-256 (Web Crypto, sem algoritmo próprio); senhas com hash; TLS |
| 8.25–8.29 | Desenvolvimento seguro e testes | ✅ | Zod em toda rota; SQL parametrizado; HTML escapado nos e-mails; 136 testes (Vitest) rodando antes do build |
| 8.30 | Desenvolvimento terceirizado | ❌ | Não há |
| 8.31 | Separação de ambientes | ✅ | Docker local (banco `budget`) × prévia e produção na Vercel (Neon) |
| 8.32 | Gestão de mudanças | ✅ | Git com commits descritivos; branch `docker-local` com prévia antes do merge na `main` |
| 8.33 | Dados de teste | ✅ | Contas de teste só no banco do Docker (`@budget.local`); testes com banco apagam os próprios dados |
| 8.34 | Proteção durante auditoria | ✅ | Auditoria lê dados mascarados (sem valores de segredo) |

## Exclusões — resumo

Fora de escopo com aceite da direção (2026-11-28): segregação de funções, estrutura física, inteligência de ameaças,
filtragem web e software instalado em servidor. Risco residual em `riscos.md`. Esta SoA é revista a cada entrega relevante.
