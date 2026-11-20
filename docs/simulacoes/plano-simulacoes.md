# Plano de simulações do Budget App

Meta: cerca de 10 simulações com a skill `simular-usuarios` e, no fim, um levantamento de requisitos baseado nelas. Cada simulação usa 16 personas, 3 fases de entrevista e 3 rodadas de grupo.

## Feitas

| # | Data | Pasta | Tema | Versão do app | Resultado | Nota média (F3 → R3) | Bloqueio que reprovou |
|---|---|---|---|---|---|---|---|
| 1 | 2026-11-17 | `2026-11-17/` | App inteiro | antes das recomendações (`2603bd2`) | REPROVADO | 1,69 → 1,44 | digitar tudo à mão (5); dados presos no aparelho (6) |
| 2 | 2026-11-17 | `2026-11-17-2/` | App inteiro (mesmas personas) | depois das 12 recomendações (`5b5707e`) | REPROVADO | 2,62 → 2,69 | dados presos no aparelho (6) |
| 3 | 2026-11-19 | `2026-11-19/` | Orçamento pessoal (16 personas novas, 10 PF) | igual à sim. 2 | REPROVADO | 2,50 → 2,44 | 5 de 10 pessoas físicas disseram "não" (limite exato) |
| 4 | 2026-11-19 | `2026-11-19-2/` | Negócio / MEI (16 personas novas, 10 donos) | igual à sim. 2 | **APROVADO** | 2,75 → 2,63 | não disparou: 3 de 10 donos "não" (aprovação só do fiado; 0 "sim") |
| 5 | 2026-11-20 | `2026-11-20/` | Confiança e dados (16 personas novas, peso em céticos e recomendadores) | igual à sim. 2 | **APROVADO** (por 1) | 2,62 → 2,62 | não disparou: 7 de 16 "não confiaria" (limite 8); nenhum dos 3 recomendadores indicaria |
| 6 | 2026-11-20 | `2026-11-20-2/` | Primeiro uso (16 personas novas, 8 de leitura lenta) | igual à sim. 2 | **APROVADO** (viés de roteiro) | 3,12 → 3,50 | não disparou: 3 de 16 não conseguiram (limite 8); o roteiro revelou o caminho; "orçamento" confundiu 14 |
| 7 | 2026-11-20 | `2026-11-20-3/` | Hábito e retenção (16 personas novas, 4 com iPhone; revelação semana a semana) | igual à sim. 2 | **REPROVADO** | 2,00 → 2,81 | 14 de 16 pararam antes do mês 1 (limite 8); "o site não avisa nada" (14); só o desafio de domingo no grupo trouxe gente de volta |
| 8 | 2026-11-20 | `2026-11-20-4/` | Acessibilidade e inclusão (16 personas novas: idosos, baixa visão, pouca leitura, sem sinal, celular simples) | igual à sim. 2 | **APROVADO** (pela regra, com ressalva) | 3,00 → 3,44 | não disparou: 5 de 16 não conseguiram (limite 8), mas nenhum dos 4 idosos conseguiu e 0 de 16 "usaria: sim"; sem internet bloqueia o uso diário (6 pedem como a única mudança) |
| 9 | 2026-11-20 | `2026-11-20-5/` | Família, casal e sócios (16 personas novas: casais, famílias, república, sócios, funcionário) | igual à sim. 2 | **REPROVADO** | 1,69 → 1,62 | 15 de 16 não dividiriam (limite 8); três forças: não junta (7), expõe demais (8), a outra pessoa não usa app (5); com uma proposta de conta compartilhada + parte "só minha", 7 de 16 dividiriam (nota hipotética 4,69) |
| 10 | 2026-11-20 | `2026-11-20-6/` | Conta e sincronização (16 personas novas: 10 perderam dados, 8 caíram em golpe) | igual à sim. 2 + proposta de conta (hipotética) | **APROVADO** | 5,31 → 6,38 | não disparou: 6 de 16 não criariam conta (limite 8); com a proposta revisada (sem SMS, Google, criptografia, revisão externa), 12 de 16; a frase de recuperação de 12 palavras assustou 7 |

## A fazer

Nenhuma. As 10 simulações planejadas foram feitas.

## Ao final

Juntar os relatórios em um documento de requisitos: requisitos funcionais e não funcionais, quantas simulações e personas sustentam cada um, prioridade, e o que precisa ser validado com usuários reais.
