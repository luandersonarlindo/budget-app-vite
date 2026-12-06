# Lições aprendidas

2026-12-06 · PMBOK 6ª (encerramento de fase) e 7ª (princípio "habilitar a mudança")

Cada retrospectiva de sprint acrescenta linhas aqui. As lições dos sprints 00 a 05 foram reconstituídas em 2026-12-06.

## Processo e produto

| Sprint | O que aconteceu | Lição | O que mudou |
|---|---|---|---|
| 00–01 | Funções técnicas (Pareto, gráficos de área) entraram antes de saber quem ia usar | Começar pelo público e pela pergunta que o app responde | `PRODUCT.md` e a essência "quanto sobra / quanto lucrei" |
| 01 → 02 | Quatro meses e meio de pausa | Sem roteiro escrito, retomar custa caro | Esta pasta e o roteiro do trimestre |
| 02 | Na simulação 6, o roteiro inteiro de telas foi entregue às personas, e a taxa de sucesso ficou inflada | Em teste de uso, mostrar uma tela por vez e perguntar "onde você toca?" | Regra seguida a partir da S8 e no [roteiro de validação](../validacao/roteiro.md) |
| 03–04 | Funções pedidas por 1 a 3 personas foram feitas sem questionar; o código cresceu 4,6× | Simulação sozinha não basta para entrar no app | Regra do app enxuto (2026-12-05) e KR3.2 |
| 04 | O bloco que descrevia o produto às personas, herdado da simulação 1, omitia o "Baixar planilha" | Conferir no código antes de reutilizar uma descrição | Conferência antes de cada simulação |
| 05 | Gráficos tirados por causa do jargão voltaram como barras simples | O problema era o nome ("Pareto") e a aba separada, não o gráfico | `BarList` dentro das telas ([`../DESIGN.md`](../DESIGN.md)) |
| 05 | A tela nova do convite foi feita, testada pela lógica, mas não vista rodando | Testes de lógica não substituem ver a tela | Item 5 do [critério de pronto](07-qualidade.md) e BL-02 |
| 03–05 | O limite de uso da conta da IA interrompeu uma rodada de simulação | Salvar respostas parciais em arquivo e retomar | Prática registrada no plano das simulações |

## Técnica

| Sprint | O que aconteceu | Lição |
|---|---|---|
| 03 | `crypto.randomUUID()` não existe fora de HTTPS e quebrava a criação do mês aberto pelo IP da rede | Usar `newId()` (`src/utils/id.js`) |
| 03 | O service worker não achava a página guardada por causa do `Vary: Origin` | `ignoreVary` no cache |
| 03 | Três vendas no "Fechar o dia" viravam uma, porque cada chamada partia da lista antiga | Atualizar o estado a partir do anterior (`setPeriods((current) => …)`) |
| 03 | O backup diário não copiava o Neon porque faltava o `.env` | Conferir a data do último arquivo de backup em cada sprint (KR2.2) |
| 03 | O dump do Neon traz uma opção própria (`pg_attver`) que não restaura num Postgres comum | `scripts/restore-check.sh` restaura como SQL |
| 04–05 | Na junção, um lançamento apagado no negócio podia voltar | Junção de três lados, lembrando os ids da última sincronização |
| 05 | O caminho de conta apagada também tira a pessoa do espaço, por cascata, e não passava pelo código | Regras de segurança no banco (gatilho), não só na rota |
| 05 | Os contêineres pararam com o reinício da máquina e os testes com banco falharam | Antes de testar: `docker compose ps`; o banco local precisa estar ligado |
