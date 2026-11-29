# Matriz de Riscos — Budget App

**Método:** Risco = Probabilidade × Impacto (escala de 1 a 3 cada; escore = P×I: 1–2 baixo, 3–4 médio, 6–9 alto).
**Tratamento:** aceitar, transferir, mitigar ou evitar. **Versão:** 1.0 — 2026-11-28. **Dono:** direção. **Modelo:** Formandos.

| # | Risco | P | I | Escore | Tratamento | Controle / evidência | Residual |
|---|---|---|---|---|---|---|---|
| R-01 | Sessão roubada por XSS | 1 | 3 | 3 médio | Mitigar | CSP só `'self'` (sem script de fora), `nosniff`, `DENY`; React escapa a saída; nenhum `dangerouslySetInnerHTML` | Baixo |
| R-02 | Descobrir quem tem conta (enumeração) | 1 | 2 | 2 baixo | Mitigar | "Esqueci a senha" responde igual existindo ou não a conta (`AuthForms`) | Baixo |
| R-03 | Injeção de SQL | 1 | 3 | 3 médio | Mitigar | 100% das consultas com `$1…`; Zod em toda rota | Baixo |
| R-04 | Perda de dados do banco | 2 | 2 | 4 médio | Mitigar | Rotina diária própria (`scripts/backup.sh`, serviço `backup` do `docker-compose.yml`): `pg_dump` do esquema `public` por dia, cópias apagadas com 30 dias (prazo da Política). RPO de 1 dia. Restauração testada em 2026-11-28 com a cópia do Neon de produção: as 8 tabelas voltaram num PostgreSQL 18 vazio em 1 s, com as mesmas contagens (`scripts/restore-check.sh`). **Ação:** repetir o teste a cada semestre; o serviço só roda com o computador ligado. **Ciclo 1:** a rotina não copiava o Neon (faltava o `.env`); corrigido e restauração testada de novo em 2026-11-29 | Baixo |
| R-05 | Perder a cópia por esquecer o código de recuperação | 2 | 3 | 6 **alto** | Mitigar | Código mostrado uma vez com "Copiar" e "Salvar em arquivo" e aceite "Guardei o código"; "Ligar outro aparelho"; aviso em `/privacidade` e `/termos`. **Ação:** pessoa de confiança (RF-43) | Médio |
| R-06 | Adivinhar o código de recuperação ou o de aparelho | 1 | 3 | 3 médio | Mitigar | Recuperação: 160 bits; aparelho: 60 bits, vale 15 minutos, uso único, no máximo 3 ativos; PBKDF2 de 310 mil iterações | Baixo |
| R-07 | Conta falsa ou robô | 2 | 1 | 2 baixo | Mitigar | Confirmação de e-mail obrigatória; limite de cadastros por IP. 🔶 Sem bloqueio de e-mail descartável (o Formandos tem) | Baixo |
| R-08 | E-mail interceptado | 1 | 2 | 2 baixo | Transferir | TLS no SMTP; o e-mail só leva link com validade de 1 hora | Baixo |
| R-09 | Outra pessoa vê os lançamentos num celular compartilhado | 2 | 3 | 6 **alto** | Mitigar | Lançamentos pertencem à primeira conta que entrou; outra conta não os vê; "Celular de outra pessoa?"; PIN opcional | Médio |
| R-10 | Deploy quebra o serviço | 2 | 2 | 4 médio | Mitigar | Prévia por branch; `npm test` antes do build; migração idempotente que recusa o pooler | Baixo |
| R-11 | Dependência de terceiros (Vercel, Neon, Google) | 2 | 2 | 4 médio | Aceitar | Sem alternativa viável para o porte; o app abre sem internet | Médio |
| R-12 | Sanção da LGPD | 1 | 3 | 3 médio | Mitigar | `legislacao.md`; exportar e apagar conta; canal do DPO; N.04. Cidade do responsável informada; 🔶 revisão jurídica pendente | Baixo |
| R-13 | Autorrevisão (quem desenvolve audita) | 3 | 2 | 6 **alto** | Mitigar | Testes e comandos como evidência objetiva, ciclo 1 com relatório (`relatorios/2026-11-28-ciclo-1.md`) e código aberto; 2ª ou 3ª parte nos casos de `auditoria.md` §1 | Médio |
| R-14 | Menor de idade com conta | 2 | 2 | 4 médio | Mitigar | Declaração de 18 anos no cadastro e no Google; Termos e Política; conta de menor identificada é apagada. A idade não é conferida | Médio |
| R-15 | Credenciais vistas fora do painel do provedor | 2 | 3 | 6 **alto** | Mitigar | Senha do banco renovada em 2026-11-28 (E-02 encerrada); senha de app do e-mail já renovada | Baixo |

## Leituras da matriz

- **Maiores escores:** R-05 (código esquecido), R-09 (celular compartilhado), R-13 (autorrevisão), com ação aberta; R-15 (credenciais) foi tratado em 2026-11-28.
- **PDCA:** planejar (esta matriz e a PSI), executar (controles no código), checar (testes e auditoria) e agir (corrigir o sintoma e a causa: por exemplo, o `SMTP_USER` com `<` `>` ganhou limpeza automática e diagnóstico em `/api/health?smtp=1`).
- **Revisão:** a cada entrega relevante ou incidente. O risco residual acima é aceito pela direção nesta versão.
