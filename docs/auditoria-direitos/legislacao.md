# Direito e Legislação em Informática — Budget App

**Versão:** 1.0 — 2026-11-28. **Responsável:** Luanderson Arlindo de Oliveira (direção e DPO).
**Canal do titular:** companysexteto@gmail.com (resposta em até 15 dias).
**Modelo:** `docs/auditoria-direitos/legislacao.md` do projeto Formandos.

> Legenda: ✅ atendido (com evidência) · 🔶 parcial ou planejado · ❌ lacuna com prazo.
> Este documento é a leitura do próprio responsável, conferida no ciclo de auditoria (`auditoria.md`). Como no Formandos, a revisão jurídica de 2ª ou 3ª parte é exigida em três casos: certificação, disputa ou incidente relevante, ou o app passar a cobrar ou a compartilhar dados entre pessoas. Ela não é condição para publicar.

## 1. LGPD — Lei 13.709/2018

**Dados tratados no servidor:** nome, e-mail, hash da senha, data do aceite (`consentAt`), dados do login Google (identificador, foto, tokens), sessões (IP, navegador, datas), tentativas de entrar (IP, por minutos), auditoria (id da conta, ação, data) e a cópia automática **criptografada no aparelho**, que o servidor não consegue ler.
**No aparelho (não vão ao servidor sem a cópia):** lançamentos de casa e do negócio, preferências.
**Sem dado sensível** (art. 11): não há saúde, religião, biometria etc. CPF e dados bancários não são pedidos.

**Bases legais:** execução do serviço pedido pela pessoa (art. 7º, V) para conta, login e cópia; consentimento no cadastro (art. 7º, I) para o aceite dos termos; legítimo interesse (art. 7º, IX) para segurança, limite de tentativas e auditoria.

| Direito (art. 18) | Status | Onde |
|---|---|---|
| Confirmação e acesso (I, II) | ✅ | "Minha conta" > "Baixar tudo o que a conta guarda" (`GET /api/account/export`, `server/account.js`) |
| Correção (III) | ✅ | Nome em "Minha conta" > "Corrigir meu nome" (`NameEditor`, `updateUser` do Better Auth); e-mail pelo canal do DPO, porque trocar exige confirmar o novo |
| Anonimização, bloqueio e eliminação (IV, VI) | ✅ | "Apagar a conta" (`DELETE /api/account`, transação, cascata em `session`, `account`, `vault`, `key_wrap`) |
| Portabilidade (V) | ✅ | Mesma exportação JSON; os lançamentos também saem pela "Cópia de tudo" em arquivo |
| Informação sobre compartilhamento (VII) | ✅ | `/privacidade`, item 6 |
| Consentimento e revogação (VIII, IX) | ✅ | Aceite obrigatório no cadastro com carimbo `consentAt` (hook `server/auth.js`); Google aceita na tela de entrar; revogar = apagar a conta |
| Crianças e adolescentes (art. 14) | ✅ | Conta só para maiores de 18, declarado no cadastro e no botão do Google; Termos item 2 e Política item 9. A idade não é conferida |
| Decisão automatizada (art. 20) | ✅ | Não há |

**Obrigações do controlador:**
- **Finalidade e registro (arts. 6º, 37):** finalidade na PSI §1; operadores na `/privacidade` (Vercel, Neon, Google).
- **Transferência internacional (art. 33):** a Vercel pode processar pedidos fora do Brasil; o banco (Neon) fica em São Paulo. Informado na Política, item 6. 🔶 Sem cláusula específica assinada com os operadores.
- **Segurança e incidentes (arts. 46, 48):** controles na SoA; norma N.04 da PSI (24 h, avaliação de comunicação à ANPD e aos titulares).
- **Encarregado (art. 41):** nome e canal em `/privacidade`, `/termos`, "Minha conta" e "Sobre e privacidade" (`src/utils/company.js`).
- **Relatório de impacto (art. 38):** dispensado pelo porte e porque os lançamentos não são legíveis no servidor; reavaliar se a base crescer ou se entrar compartilhamento entre pessoas (RF-44 a RF-48).
- **Identificação (RNF-10):** ✅ controlador e DPO é a pessoa física Luanderson Arlindo de Oliveira, de Lagoa de Itaenga (PE), informado em `/privacidade`, `/termos` e "Sobre e privacidade". Por decisão do responsável (2026-11-28), não haverá MEI ou CNPJ; o canal de suporte é o e-mail do DPO.

## 2. Marco Civil da Internet — Lei 12.965/2014

- **Guarda de registros (arts. 13–15):** ✅ tabela `auditoria` (`server/schema.sql`, escrita em `server/audit.js`): conta apagada, código de recuperação criado, código de aparelho criado, usado ou apagado. Retenção de 5 anos, com limpeza manual registrada. As sessões do Better Auth (IP e navegador) cobrem o acesso por 7 dias.
- **Proteção dos dados (art. 7º):** sem venda de dados nem perfil de consumo; cookie só de sessão.

## 3. Crimes cibernéticos — Lei 12.737/2012

Invadir conta alheia é crime (art. 154-A do Código Penal). No projeto: sessão exigida em toda rota da API (`requireUser` em `server/app.js`); nenhuma rota age em conta alheia (o id sempre vem da sessão); limite de tentativas no login; a cópia é ilegível sem a chave do aparelho.

## 4. Software e direitos autorais — Leis 9.609/1998 e 9.610/1998

- Código do app: titularidade de Luanderson Arlindo de Oliveira; dependências com licenças compatíveis (`package.json`).
- Ilustração Amico (Storyset/Freepik) com a atribuição exigida no rodapé da vitrine (`src/components/showcase/Showcase.jsx`).

## 5. Consumidor — CDC (Lei 8.078/1990), no que couber

Serviço gratuito. Informação clara em português simples; Termos sem cláusula que tire direitos; aviso de 60 dias antes de encerrar o projeto (Termos, item 7, RNF-13); canal de atendimento = DPO. Se um dia houver plano pago, reavaliar oferta, arrependimento e nota fiscal.

## 6. Adequação feita (2026-11-28)

1. ✅ Páginas públicas `/privacidade` e `/termos`, com links no cadastro, no botão do Google, no rodapé da vitrine, na tela de entrar, em "Minha conta" e em "Sobre".
2. ✅ Baixar tudo e apagar a conta em "Minha conta".
3. ✅ Aceite explícito com data e hora (`consentAt`) e declaração de 18 anos ou mais.
4. ✅ Canal do DPO visível.
5. ✅ HTTPS, HSTS e CSP (`vercel.json`); trilha `auditoria` com retenção definida.
6. ✅ Correção do nome pela tela; backup diário do banco com restauração testada.
7. ✅ Cidade do responsável (2026-11-28).
8. ✅ Ciclo 1 da auditoria interna (`relatorios/2026-11-28-ciclo-1.md`). A revisão jurídica e a de segurança por outra pessoa seguem a regra de `auditoria.md` §1 (certificação, disputa ou incidente, cobrança ou compartilhamento).
