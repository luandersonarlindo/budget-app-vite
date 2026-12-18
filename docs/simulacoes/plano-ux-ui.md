# Plano de simulações de UX/UI — série 3 (especialistas)

**Branch:** `simulacoes-usuarios` (da `docker-local`, sem prévia na Vercel). Não mexer na `main`.
**Meta:** melhorar a interface do app com rodadas de especialistas sêniores (10+ anos de experiência), em que **as skills decidem e a simulação só informa**.
**Fora do escopo (congelado, "está ótima"):** a vitrine e o login/cadastro.

## 1. O que não se mexe

| Área | Arquivos |
|---|---|
| Vitrine | `src/components/showcase/*` e a rota `/` |
| Login e cadastro | `src/components/auth/LoginPage.jsx`, `AuthForms.jsx`, `AuthGate.jsx` |

Os componentes de `auth/` que moram dentro da conta (`VaultCard`, `TrustedPeople`, `CodeBox`, `NameEditor`, `AccountSections`) entram no escopo, só pela tela "Minha conta".
**Trava de cada rodada:** `git diff --stat <início da rodada> -- src/components/showcase src/components/auth/LoginPage.jsx src/components/auth/AuthForms.jsx src/components/auth/AuthGate.jsx` precisa sair vazio. Se não sair, a rodada não fecha.

## 2. Quem decide (ordem de autoridade)

1. **O que o usuário já decidiu:** `PRODUCT.md`, `docs/DESIGN.md` ("A cédula", regra dos 4,5, três tamanhos de letra, alvos de 44 px) e a essência do `docs/analise-essencia.md`.
2. **As skills**, com o papel de cada uma:
   - `impeccable` — árbitra principal. O app é modo **Operate**: legibilidade, consistência e a cena real de uso valem mais que expressão. Roda `critique` (nota heurística /40), `audit` (a11y, responsivo), `detect` (anti-padrões) e, para corrigir, `layout`, `clarify`, `typeset`, `distill`, `harden`, `adapt`, `polish`.
   - `taste-skill` — vale onde cabe. Ela foi feita para sites de empresa, então **não arbitra a tela do app** (cartão, nota, formulário); entra nas regras de texto (`references/copy*.md`: voz simples, sem frase de modelo de IA) e em qualquer superfície de "apresentação" que surgir (ex.: tela "Sobre").
   - `awesome-design-md` — só referência de acabamento (Wise, NerdWallet), sem copiar identidade.
   - `playwright-cli` — as capturas de antes e depois, no navegador real.
   - `img2threejs` — não se aplica (não há 3D).
3. **A simulação** — informa. Cada achado dos especialistas é só uma hipótese até uma skill confirmá-lo.

**Regra de conflito:** se o especialista diz X e a skill (ou o DESIGN.md) diz Y, vale Y. O achado vai para a tabela de vereditos com a regra citada. A simulação nunca desempata a favor de si mesma.
**Regra de essência (`app-enxuto`):** a simulação não cria função nova. Achado que pede função vai para a lista "Para o usuário decidir" e não entra na rodada. Mudança de tela só se serve a "quanto entra, quanto gastei, quanto sobra" (casa) e "quanto vendi, quanto gastei, quanto lucrei" (negócio), ou se tira coisa da tela.

## 3. Os especialistas

Painel de 8 por rodada, escolhidos entre os perfis abaixo conforme o tema. Cada um recebe **as capturas reais** (não o roteiro) e os critérios do seu ofício, e responde em formato fixo: achado, tela, gravidade 0–4, evidência, sugestão.

| Perfil | Olha para |
|---|---|
| Pesquisadora de UX sênior (baixa renda, letramento financeiro) | o que a pessoa entende sozinha; palavras; carga mental |
| Designer de interação mobile (Android simples, uma mão) | gesto, alcance do polegar, 44 px, teclado, erro de toque |
| Especialista em acessibilidade (WCAG, TalkBack, baixa visão) | contraste 4,5:1, letra Maior, foco, leitor de tela, cor sozinha |
| UX writer pt-BR | rótulos, mensagens de erro, tom, tamanho do texto |
| Designer de UI / sistemas visuais | hierarquia, ritmo, tokens, consistência com o DESIGN.md |
| Especialista em finanças comportamentais / fintech | confiança, números, "sobra" vs. "falta", avisos |
| Designer de estados e resiliência | vazio, carregando, erro, offline, dado enorme, nome longo |
| Especialista em idosos e baixa escolaridade | leitura, medo de errar, desfazer, confirmações |

Para cada rodada: 2 especialistas do perfil mais ligado ao tema, mais os 6 outros. Eles se contradizem de propósito; quem resolve é a skill.

## 4. Como cada rodada funciona

1. **Linha de base.** `playwright-cli`: capturar as telas do tema a 390 px e 360 px, tema claro e escuro, letra Normal e Maior (150%, o máximo; o 175% saiu em 2026-12-05), com dado de exemplo cheio e com dado vazio. Salvar em `docs/simulacoes/ux-ui-N/antes/`.
2. **Veredito das skills antes dos especialistas.** `impeccable critique` (nota /40, achados P0–P3), `impeccable audit`, `impeccable detect src/...` e `node scripts/contraste.mjs`. Isso fixa o que as skills já enxergam, para a simulação não ancorar o resultado.
3. **Simulação.** 8 especialistas, uma tela por vez, em rodada individual e depois uma rodada em que eles comentam os achados uns dos outros. Salvar as respostas parciais em arquivo (o limite de uso já interrompeu rodada).
4. **Arbitragem.** Tabela `achado → fonte (skill ou especialista) → regra citada → decisão (fazer / não fazer / usuário decide) → motivo`. Só entra na rodada o que uma skill confirma.
5. **Implementação.** Carregar `impeccable` (e `taste-skill` quando houver texto) **antes** de escrever o JSX e rodar `craft-floor` do impeccable. Usar os comandos `layout`, `clarify`, `typeset`, `distill`, `harden`, `adapt`, `polish` conforme o achado. Usar só tokens do `index.css`, nada de cor fixa.
6. **Depois.** Repetir as capturas em `docs/simulacoes/ux-ui-N/depois/`, repetir `critique`, `audit`, `detect`, `contraste.mjs`, `npm test` e o lint.
7. **Fecho.** Relatório `docs/simulacoes/ux-ui-N/relatorio.md`, a tabela "Feitas" abaixo atualizada e a trava da seção 1. Commit na `simulacoes-usuarios`.

## 5. Critério de fechamento de cada rodada

Não existe "aprovado ou reprovado por votos". A rodada fecha quando:

- a nota do `impeccable critique` das telas do tema **não cai** e todo achado P0 e P1 confirmado está resolvido ou justificado como "usuário decide";
- `detect` sem achado novo, `contraste.mjs` passa, testes e lint passam;
- nada fica transbordando a 360 px com letra Maior, e todo alvo de toque tem 44 px;
- a trava da seção 1 está vazia;
- a quantidade de elementos por tela não aumentou (ou aumentou com algo que saiu).

## 6. Rodadas

| # | Tema | Telas e arquivos principais | Perfis em destaque |
|---|---|---|---|
| 0 | Linha de base de todo o app | todas as telas, 4 combinações (claro/escuro × letra Normal/Maior) | Acessibilidade, UI |
| 1 | O mês da casa | `budget/BudgetDetailView`, `MonthPortrait`, `patterns/Nota`, `PeriodSummary`, `FirstMonth` | UI, finanças comportamentais |
| 2 | Anotar em segundos | `QuickAdd`, `ExpenseForm`, `IncomeForm`, `MicButton`, `patterns/FormDialog`, `ScreenDialog` | Interação mobile, idosos |
| 3 | Contas, parcelas e estados | `BillsPanel`, `InstallmentsPanel`, `ExpenseList`, `patterns/StateWord`, `RowActions` | UX writer, pesquisadora |
| 4 | Negócio: venda, fiado, lucro | `business/PeriodDetailScreen`, `PeriodListScreen`, `ReceivablesPanel`, `ProfitByProduct`, `CloseDayCard`, `MeiLimit` | Finanças comportamentais, pesquisadora |
| 5 | Navegação, lista de meses e "Mais"/"Opções" | `App.jsx`, `budget/BudgetListView`, `ui/sidebar`, menus | Interação mobile, UI |
| 6 | Conta, PIN, cópia e compartilhamento | `AccountPage`, `PinSettings`, `PinLock`, `VaultCard`, `sharing/*` | Idosos, acessibilidade |
| 7 | Estados e resiliência | vazio, carregando, erro, offline, banners (`InstallBanner`, `BackupBanner`), nomes e valores enormes | Estados, acessibilidade |
| 8 | Fecho | `critique` geral, `polish`, atualizar `docs/DESIGN.md` e `.impeccable/surfaces` | todos |

A ordem segue o uso real: o mês e o anotar primeiro, porque é onde a pessoa mais passa tempo. Se o usuário quiser menos rodadas, juntar 3 com 2 e 7 com 6.

## 7. Feitas

| # | Data | Pasta | Tema | Nota /40 antes → depois | Achados confirmados | Decididos pelo usuário | Commit |
|---|---|---|---|---|---|---|---|
| 0 | 2026-12-17 | `ux-ui-0/` | Linha de base | 29/40 (provisória) | 5 hipóteses (A1 a A5); A1 corrigida na rodada 1 | — | a333172 |
| 1 | 2026-12-17 | `ux-ui-1/` | O mês da casa | não refeita (leitura provisória 29/40) | 3 feitos, 6 rejeitados, 5 para o usuário | pendentes (`ux-ui-1/arbitragem.md`) | 2839a7c |
| 2 | 2026-12-17 | `ux-ui-2/` | Anotar em segundos | não refeita | 12 feitos, 8 rejeitados/adiados, 3 para o usuário | pendentes (`ux-ui-2/arbitragem.md`) | 9bd8e91 |
| 3 | 2026-12-17 | `ux-ui-3/` | Contas, parcelas e estados | não refeita | 8 feitos, 6 rejeitados, 6 para o usuário | pendentes (`ux-ui-3/arbitragem.md`) | 52d7395 |
| 4 | 2026-12-17 | `ux-ui-4/` | Negócio: venda, fiado, lucro | não refeita | 9 feitos, 5 rejeitados, 7 para o usuário | pendentes (`ux-ui-4/arbitragem.md`) | aa8d47a |
| 5 | 2026-12-17 | `ux-ui-5/` | Navegação, lista de meses, "Mais" e "Opções" | não refeita | 8 feitos, 5 rejeitados, 7 para o usuário | pendentes (`ux-ui-5/arbitragem.md`) | ad688ab |
| 6 | 2026-12-17 | `ux-ui-6/` | Conta, PIN, cópia e dados | refeita com os 4 que faltaram (`arbitragem-reforco.md`) | 4 feitos, 3 rejeitados, 5 para o usuário | pendentes (`ux-ui-6/arbitragem.md`) | 65e9896 |
| 7 | 2026-12-17 | `ux-ui-7/` | Estados e resiliência (nomes e valores enormes) | não feita (teste direto) | 2 feitos, 3 para o usuário | pendentes (`ux-ui-7/relatorio.md`) | 48bd7cf |
| 8 | 2026-12-17 | `ux-ui-8/` | Fecho e opções para decidir | — | — | `ux-ui-8/decisoes.md` | fe21806 |

## 8. Para o usuário decidir

Lista de achados que pedem função nova, mudam a essência ou dividem as skills. Começa vazia.

## 9. Pontos em aberto

- A rodada 6 precisa de um acesso logado no Docker local; o modo exemplo não tem "Minha conta", PIN nem compartilhamento.

- Quantidade de rodadas (padrão: 8 e a linha de base).
- Fazer o commit ao fim de cada rodada, como na série 2 (padrão: sim, sem perguntar; sem push).
- Se a rodada 6 deve incluir o fluxo de compartilhamento ou se ele fica de fora, por ser função em teste.
