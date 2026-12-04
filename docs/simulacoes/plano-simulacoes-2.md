# Plano de simulações do Budget App — série 2

**Branch:** `simulacoes-usuarios`, criada da `docker-local` em 2026-11-29 (`1d910f7`). Não gera prévia na Vercel (`vercel.json`).
**Versão testada:** a de produção (https://budget-app-vite-chi.vercel.app), rodando no Docker local (http://localhost:5173), igual à `main` `0b6f08e`.
**Meta:** 10 simulações com a skill `simular-usuarios` na versão **atual** do app, para comparar com a série 1 (`plano-simulacoes.md`) e decidir os próximos passos anotados em `docs/requisitos.md`.

**Como conduzir cada rodada** (igual à série 1):
- Usar 16 personas **novas**, com peso no segmento do tema.
- Fazer 3 fases de entrevista e 3 rodadas de grupo.
- Perguntar ao responsável só a condição de parada.
- Em tema de uso, revelar uma tela por vez e perguntar "onde você toca?", sem entregar o roteiro inteiro: na simulação 6 da série 1, isso inflou a taxa de sucesso.
- Salvar as respostas parciais em arquivo; o limite de uso já interrompeu uma rodada.
- Fazer o commit ao fim de cada simulação, quando o responsável pedir.

**O que mudou desde a série 1:**
- Funciona sem internet e pode ser instalado (PWA).
- Avisa das contas e lembra pela agenda.
- Tem lançamento rápido com microfone, extrato CSV, parcelas e divisão das contas.
- No Negócio: fiado com cobrança pelo WhatsApp, fechar o dia, lucro por produto e relatório do ano. O DAS saiu.
- Login obrigatório com cópia criptografada, pessoa de confiança, baixar e apagar a conta, e PIN.
- Novo visual no modelo do Formandos: abas, diálogos e "Opções".
- Auditoria interna no lugar da revisão externa.

## Temas

O tema 4 (pessoas idosas) saiu a pedido do responsável em 2026-11-29 e foi trocado por "Celular dividido em casa".

Condição de parada da simulação 1: reprova se 8 ou mais das 16 personas disserem que não usariam.

| # | Tema | Pergunta principal | Ligação com a série 1 e com os requisitos |
|---|---|---|---|
| 1 | App inteiro, versão atual | Depois de tudo o que foi entregue, o app é aprovado? | Repete a S1 e a S2 (reprovadas) para medir a diferença |
| 2 | Entrar e criar a conta | O login obrigatório afasta quem só queria anotar? | Na S10, 4 de 16 não criariam conta; o RNF-09 foi substituído |
| 3 | Primeiro uso no visual novo | Abas, diálogos e "Opções" ajudam ou confundem quem lê pouco? | S6; uma tela por vez |
| 4 | Celular dividido em casa | Quem divide o celular com o parceiro, os filhos ou os pais se sente seguro com o PIN, o "Sair rápido" e a proteção de outra conta? | Risco R-09 (alto) em `docs/auditoria-direitos/riscos.md`; RF-36; pergunta 6 de "O que validar" (violência patrimonial) |
| 5 | Hábito em 30 dias | Os avisos, os lembretes e o desafio de domingo seguram a pessoa até o fim do mês? | Na S7, 14 de 16 pararam |
| 6 | Negócio e MEI hoje | Sem o DAS, com abas, fiado e relatório do ano, o Negócio continua aprovado? | S4; RF-22 descartado; RF-24 a RF-27 pendentes |
| 7 | Confiança sem revisão externa | A auditoria interna publicada basta para confiar? | Na S10, 8 de 16 condicionaram a adesão à revisão externa (RNF-11) |
| 8 | Perder o celular | A pessoa de confiança e o código de recuperação funcionam para quem perdeu tudo? | S10; item 4 de "O que validar com pessoas reais" |
| 9 | Casal e sócios, proposta de compartilhamento | Com uma proposta concreta (hipotética) de RF-44 a RF-48, quem dividiria? | Na S9, 15 de 16 não dividiriam; serve de base para o plano próprio |
| 10 | O que falta | Entre os requisitos fora das fases, quais as pessoas sentem falta de verdade? | Prioriza RF-07, RF-09, RF-16, RF-17, RF-18, RF-21, RF-37 e RF-38 |

## Feitas

| # | Data | Pasta | Tema | Versão do app | Resultado | Nota média (F3 → R3) | Bloqueio que reprovou |
|---|---|---|---|---|---|---|---|
| 1 | 2026-11-29 | `2026-11-29/` | App inteiro, versão atual (16 personas novas) | produção (`0b6f08e`) | **REPROVADO** (no limite: 8 de 16 "não") | 3,50 → 3,72 | Conta obrigatória sem testar com exemplo, mais a senha do Gmail que a pessoa não sabe (5 bloqueados); confiança (uma pessoa só, sem revisão de fora, "vercel.app"); digitar tudo. 0 "sim" e 8 "talvez"; o grupo não mudou ninguém |
| 2 | 2026-11-29 | `2026-11-29-2/` | Entrar e criar a conta (telas uma por vez) | produção (`0b6f08e`) | **APROVADO** (0 de 16 "não"; 6 "só com ajuda", 4 "talvez") | 3,44 → 3,75 | Não reprovou, mas só 8 de 16 entrariam sozinhos: 6 desistem na vitrine sem exemplo; e-mail feito por parente; medo de link; celular dividido sem o PIN à vista. 0 "usaria: sim" |
| 3 | 2026-11-29 | `2026-11-29-3/` | Primeiro uso no visual novo (telas uma por vez) | produção (`0b6f08e`) | **APROVADO** (1 de 16 não anotou sozinho), com alerta de viés (94% de sucesso) | 4,56 → 3,81 | Não reprovou. Anotar é fácil pelo lançamento rápido, mas a tela do mês tem coisa demais e os tipos 50/20/30 não dizem nada; o grupo concluiu que não há backup nem senha (existem, mas não aparecem). 0 "usaria: sim". **Errata:** o briefing dizia, errado, que o lançamento rápido grava "Pendente" |
| 4 | 2026-11-29 | `2026-11-29-4/` | Celular dividido em casa (telas uma por vez) | produção (`0b6f08e`) | **APROVADO** (1 de 16 "não se sentiria seguro"), mas 15 "talvez" e 0 "sim" | 4,56 → 4,44 | Não reprovou. O PIN não tranca de novo ao voltar do WhatsApp, o aviso na tela bloqueada mostra nome e valor (pior vazamento para 12) e o PIN vem desligado e escondido (10 não achariam). Quem mais precisa calou no grupo aberto |
| 5 | 2026-11-30 | `2026-11-29-5/` | Hábito em 30 dias (uma semana por vez) | produção (`0b6f08e`) | **APROVADO** (4 de 16 pararam), mas só 1 anotou com regularidade até o fim; 11 "às vezes" | 3,50 → 3,94 | Não reprovou. Nada puxa de volta (lembretes desligados, escondidos e por arquivo), os dias perdidos não têm como ser repostos (15 de 16 querem "quanto gastou nesses dias?") e o fim do mês não entrega retrato. Com "às vezes" de 2 dias ou menos contado como parada, seriam 9 de 16 |
| 6 | 2026-11-30 | `2026-11-29-6/` | Negócio e MEI hoje (telas uma por vez) | produção (`0b6f08e`) | **APROVADO** (3 de 16 "não usaria"), 13 "talvez", 0 "sim" | 4,38 → 4,56 | Não reprovou. Todos anotaram o fiado, mas os 16 ficaram "com dúvida" sobre o lucro (casa misturada, retirada do dono, taxa do cartão, gastos fora do "Fechar o dia"). A cobrança agrada, mas 11 mudariam o texto; falta o teto do MEI. "Quem paga e onde ficam os dados" pela quarta vez |
| 7 | 2026-11-30 | `2026-11-29-7/` | Confiança sem revisão externa (telas uma por vez) | produção (`0b6f08e`) | **REPROVADO** (9 de 16 "não confiaria sem revisão de fora"), 7 "talvez", 0 "sim" | 3,94 → 4,13 | Ninguém de fora revisou, uma pessoa só sem CNPJ nem telefone, "quem paga a hospedagem" (quinta vez) e ninguém conhecido usa. "Projeto pessoal de estudo" soa como cobaia; só 5 achariam a auditoria. Leigos querem Procon ou Sebrae; técnicos, relatório assinado. 4 "usaria: sim", mas só com dado que não prejudica |
| 8 | 2026-12-03 | `2026-11-29-8/` | Perder o celular (telas uma por vez, antes e depois da perda) | produção (`0b6f08e`) | **APROVADO** (6 de 16 "não recuperaria sozinho"), 9 "usaria: sim" | 6,63 → 7,06 | Não reprovou. Quem ligou a cópia recuperou tudo (8 de 8), mas só 8 de 16 ligariam, e a tela à vista torna isso otimista. Os 6 que perdem tudo são os 4 indiferentes (sem endereço, sem "Minha conta", sem 32 letras) e 2 donos de negócio com pressa. 13 pedem o aviso "sua conta tem uma cópia" no celular novo; o grupo concluiu que o filho deve ligar a cópia pelos pais |
| 9 | 2026-12-04 | `2026-11-29-9/` | Casal e sócios, proposta de compartilhamento (hipotética, telas uma por vez) | produção (`0b6f08e`) + proposta de RF-44 a RF-48 (não existe) | **APROVADO** por um voto (7 de 16 "não dividiria"), 4 "usaria: sim" | 5,44 → 5,50 | Não reprovou, mas só 6 acham que o outro aceitaria, e só 5 dividiriam com quem aceita. O "Só minha" é usado por 15, mas ninguém confia por inteiro, porque o padrão é "Dividido" (11 pedem "Só minha" por padrão). Pesam a conta obrigatória do outro (8), "uma pessoa só, sem ninguém de fora" (12) e o aviso de saída, que entrega quem esconde (P02, P15) |
| 10 | 2026-12-04 | `2026-11-29-10/` | O que falta (8 requisitos fora das fases; ordem das listas alternada) | produção (`0b6f08e`) | **REPROVADO** (nenhum item com 8 "muito"; o máximo foi 4: metas, mais bancos e "como conferir") | 3,31 → 3,94 | A lista não é o que falta. O pedido mais repetido estava fora dela: "quem responde pelo app, onde ficam os dados e como levar tudo embora" (9 no fim); depois, DAS e teto do MEI (os 5 ligados a negócio). Metas é o item mais aceito (12 "muito" + "um pouco"). 0 "usaria: sim". **Errata:** o briefing (herdado da simulação 1) não citou o "Baixar planilha (Excel)", que existe |

## Ao final

Um levantamento comparando a série 1 com a série 2, com a ordem dos próximos passos atualizada em `docs/requisitos.md`.

Feito em 2026-12-04: `levantamento-series-1-e-2.md`. Em `docs/requisitos.md` entraram RF-52 a RF-63, RNF-16 e as decisões D7 a D9, com prioridades revistas e a nova ordem dos próximos passos.
