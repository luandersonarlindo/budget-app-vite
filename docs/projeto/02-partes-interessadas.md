# Partes interessadas

2026-12-06 · PMBOK 6ª (registro das partes interessadas) e 7ª (domínio Partes interessadas)

**Atenção:** até o lançamento, nenhuma pessoa real usou o app. Tudo o que se sabe sobre o público vem de 320 **personas sintéticas** em 20 simulações ([`../simulacoes/`](../simulacoes/)). Elas indicam o que provavelmente importa, mas não provam nada.

## Registro

| # | Parte interessada | Interesse no projeto | Poder | Interesse | Como envolver | Fonte |
|---|---|---|---|---|---|---|
| PI-01 | **Responsável** (Luanderson) | Dono, desenvolve, decide e responde pela LGPD | Alto | Alto | Decide tudo; planejamento, revisão e retrospectiva de cada sprint | [Termo](01-termo-de-abertura.md) |
| PI-02 | **Pessoas que cuidam do dinheiro da casa**, com renda baixa ou variável | Saber quanto sobra no mês | Baixo hoje; alto depois do lançamento | Alto | Simulações agora; testes 1 a 4 do roteiro depois do lançamento | [`../../PRODUCT.md`](../../PRODUCT.md) |
| PI-03 | **Donos de pequeno negócio e MEI** (bolo, manicure, barraca) | Saber se estão lucrando; DAS e teto do MEI | Baixo hoje | Alto | Simulações S4 e S2-6; teste com donos depois do lançamento | [`../requisitos.md`](../requisitos.md) |
| PI-04 | **Idosos e quem lê pouco** | Letra grande, palavras simples, poucos passos | Baixo | Alto | Teste 1 do roteiro (5 pessoas acima de 60 anos e 5 que leem pouco) | Simulação S8 |
| PI-05 | **Quem usa leitor de tela** | TalkBack e VoiceOver funcionando | Baixo | Alto | Teste com quem usa no dia a dia, depois do lançamento | [`../acessibilidade/`](../acessibilidade/) |
| PI-06 | **Quem divide** (casal, sócio, caixa, contador) | Ver só o que foi dividido; ninguém vigiar ninguém | Baixo | Médio | Dividir fica nos "Recursos em teste" até a revisão D7; teste 5 depois | Simulações S9 e S2-9 |
| PI-07 | **Pessoas em situação de violência patrimonial** | Que o app não vire ferramenta de controle | Baixo | Alto | Parte "Só meu" por padrão (D3); conversa com assistentes sociais (teste 6) | D2 e D3 em [`../requisitos.md`](../requisitos.md) |
| PI-08 | **Revisor de fora (2ª parte)**, a definir | Revisar a segurança do dividir e assinar um resumo | Médio | Médio | Pacote de revisão no Sprint 06 ([backlog](agil/backlog.md)) | D7 |
| PI-09 | **ANPD e a LGPD** | Cumprimento da lei de dados pessoais | Alto | Baixo | Política, Termos, canal do DPO, auditoria interna | [`../auditoria-direitos/legislacao.md`](../auditoria-direitos/legislacao.md) |
| PI-10 | **Fornecedores:** Vercel, Neon, Google (login), Gmail (SMTP) | Contrato e limites dos planos | Alto | Baixo | Conferir limites antes do lançamento | [Recursos e custos](09-recursos-e-custos.md) |
| PI-11 | **Autores das ilustrações** (Storyset, Amico) | Crédito pelo uso | Baixo | Baixo | Crédito nas páginas | [`../../PRODUCT.md`](../../PRODUCT.md) |
| PI-12 | **IA de apoio** (Claude Code) | Propor, escrever e conferir; nunca decide | — | — | Segue as regras escritas em [governança](08-governanca-e-comunicacao.md) | — |

## Matriz poder × interesse

| | **Interesse baixo** | **Interesse alto** |
|---|---|---|
| **Poder alto** | Manter satisfeito: PI-09 (ANPD), PI-10 (fornecedores) | Gerenciar de perto: PI-01 (responsável) |
| **Poder baixo** | Monitorar: PI-11 (ilustrações) | Manter informado: PI-02 a PI-07 e, ao entrar, PI-08 |

Depois do lançamento, PI-02 a PI-05 passam para "gerenciar de perto": o que eles fizerem decide o que fica no app.

## Como as partes são ouvidas

| Quando | O quê |
|---|---|
| Antes do lançamento | Simulações (com a lição de mostrar uma tela por vez) e a análise de essência |
| Depois do lançamento | Os testes de [`../validacao/roteiro.md`](../validacao/roteiro.md), na ordem de importância |
| Sempre | Página pública "Quem responde" (`/quem-responde`) e o canal do DPO |
