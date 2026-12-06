# Recursos e custos

2026-12-06 · PMBOK 6ª (recursos e custos) e 7ª (domínio Planejamento)

## Pessoas

| Recurso | Papel | Disponibilidade |
|---|---|---|
| Responsável | Product Owner, desenvolvedor, testador, DPO | A definir por sprint (capacidade em pontos, ver o [processo](agil/processo.md)) |
| IA de apoio (Claude Code) | Propõe, escreve e confere código e documentos; nunca decide | Sob demanda |
| Revisor de fora (D7) | Revisão de 2ª parte | A encontrar ([backlog](agil/backlog.md), BL-04) |

## Ferramentas e serviços

| Serviço | Uso | Plano | Custo hoje |
|---|---|---|---|
| Vercel | Site e API (Functions) | Hobby: uso pessoal e **não comercial** | R$ 0 |
| Neon | Banco Postgres em São Paulo | Grátis: dorme sem uso, tem limite de armazenamento | R$ 0 |
| Google Cloud | "Entrar com Google" (OAuth) | Grátis | R$ 0 |
| Gmail | E-mails da conta por SMTP, com senha de app | Conta pessoal | R$ 0 |
| GitHub | Código, issues e quadro | Grátis | R$ 0 |
| Domínio | `budget-app-vite-chi.vercel.app` | Endereço grátis da Vercel | R$ 0 |
| Docker local | App, API, banco de teste, Mailpit e backup diário | No computador do responsável | Energia do computador |
| IA de apoio | Desenvolvimento | Assinatura do responsável | Fora do custo do app |

**Custo mensal do app hoje: R$ 0** (KR3.1).

## O que pode mudar o custo

| Gatilho | Efeito provável | Quando olhar |
|---|---|---|
| Uso comercial (cobrar, anúncio, empresa) | Sair do plano Hobby da Vercel para um plano pago | Antes de qualquer cobrança |
| Muitas pessoas com cópia diária | Banco e funções podem passar do limite grátis | Estimativa para mil usuários (BL-07; item 9 de "O que validar com pessoas reais" em [`../requisitos.md`](../requisitos.md)) |
| Domínio próprio | Registro anual do domínio | Se o responsável quiser |
| Revisão de 3ª parte (empresa) | Contratação | Só nos gatilhos da regra do Formandos |

## Como estimar (BL-07)

A estimativa para mil usuários deve dizer:
1. o tamanho médio do cofre por pessoa (o limite é 2 MB) e o total no banco;
2. quantas chamadas à API por pessoa por dia (sincronizar, entrar);
3. o limite de cada plano grátis, conferido na página do fornecedor na data;
4. o mês em que o plano grátis deixa de bastar e quanto custaria o seguinte.
