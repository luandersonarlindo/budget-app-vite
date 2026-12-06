# Backlog do produto

2026-12-06 · ordem decidida pelo responsável (Product Owner) · estimativa em pontos (1, 2, 3, 5, 8)

**Como ler:**
- **Prioridade:** P0 é necessário para o lançamento; P1 importa neste trimestre; P2 fica para depois.
- **KR:** o resultado-chave de [`../03-okrs.md`](../03-okrs.md) que o item ajuda.
- **Issue:** o número no GitHub. O quadro do dia a dia é o projeto [Budget App — Sprints](https://github.com/users/luandersonarlindo/projects/2).
- **Regra do app enxuto:** função nova só entra aqui depois que o responsável decidir. Por isso, a lista abaixo não tem nenhuma função nova para quem usa o app.

## Neste trimestre (dez/2026 a fev/2027)

| Código | Item | Critério de aceite | Prior. | Pontos | KR | Módulo | Sprint | Issue |
|---|---|---|---|---|---|---|---|---|
| BL-01 | Escrever a lista "pronto para lançar" | Lista em `docs/projeto/lancamento.md` com cada item conferível e um dono | P0 | 2 | KR1.1 | gestão | 06 | [#1](https://github.com/luandersonarlindo/budget-app-vite/issues/1) |
| BL-02 | Ver a tela do convite rodando (código para quem convida e campo para quem recebe) | Fluxo feito no navegador com duas contas, letra grande e tema escuro; problemas corrigidos ou registrados | P0 | 2 | KR1.3 | dividir | 06 | [#2](https://github.com/luandersonarlindo/budget-app-vite/issues/2) |
| BL-03 | Pacote para a revisão de fora (D7) | Resumo de 1 página do que o dividir faz, os 3 pontos corrigidos, como rodar os testes e o que o revisor deve olhar | P0 | 3 | KR2.1 | segurança | 06 | [#11](https://github.com/luandersonarlindo/budget-app-vite/issues/11) |
| BL-04 | Encontrar o revisor e fazer a revisão de 2ª parte | Resumo assinado em `docs/auditoria-direitos/relatorios/` | P0 | 5 | KR2.1 | segurança | 08 | [#12](https://github.com/luandersonarlindo/budget-app-vite/issues/12) |
| BL-05 | Teste de restauração do backup do Neon (mensal) | `scripts/restore-check.sh` com a cópia mais recente; resultado registrado no sprint | P0 | 1 | KR2.2 | infra | 06, 08, 10 | [#3](https://github.com/luandersonarlindo/budget-app-vite/issues/3) |
| BL-06 | Conferir os limites dos planos da Vercel e do Neon | Limites anotados com a data e a fonte em [`../09-recursos-e-custos.md`](../09-recursos-e-custos.md) | P0 | 2 | KR3.1 | infra | 06 | [#4](https://github.com/luandersonarlindo/budget-app-vite/issues/4) |
| BL-07 | Estimar o custo para mil usuários | Os 4 pontos de "Como estimar" em [`../09-recursos-e-custos.md`](../09-recursos-e-custos.md) respondidos | P1 | 3 | KR3.1 | infra | 07 | [#5](https://github.com/luandersonarlindo/budget-app-vite/issues/5) |
| BL-08 | Medir os toques para anotar um gasto e baixar para no máximo 2 | Contagem registrada; se passar de 2, proposta de mudança decidida pelo responsável | P0 | 3 | KR1.2 | casa | 07 | [#6](https://github.com/luandersonarlindo/budget-app-vite/issues/6) |
| BL-09 | Rever os riscos altos R-05, R-09 e R-13 | Matriz atualizada com ação nova ou aceite com data | P1 | 2 | KR2.4 | segurança | 06 | [#13](https://github.com/luandersonarlindo/budget-app-vite/issues/13) |
| BL-10 | Guarda de tamanho: medir linhas de código e o carregamento inicial | Script em `scripts/` que mostra os dois números e avisa se passar de 19.500 linhas ou 240 KB | P1 | 3 | KR3.2, KR3.3 | infra | 07 | [#7](https://github.com/luandersonarlindo/budget-app-vite/issues/7) |
| BL-11 | Marcar a data de lançamento e como as primeiras pessoas vão chegar | Data no [cronograma](../05-cronograma-e-marcos.md); plano curto de divulgação | P0 | 2 | KR1.4 | gestão | 07 | [#8](https://github.com/luandersonarlindo/budget-app-vite/issues/8) |
| BL-12 | Testar o app em produção num celular Android real | Instalar, usar sem internet, receber aviso, PIN e cópia em HTTPS; achados registrados | P0 | 3 | KR1.1, KR1.3 | infra | 06 | [#9](https://github.com/luandersonarlindo/budget-app-vite/issues/9) |
| BL-13 | Auditoria interna, ciclo 2 | Relatório em `docs/auditoria-direitos/relatorios/` com o dividir e a D7 incluídos | P0 | 5 | KR2.3, KR2.4 | segurança | 08 | [#14](https://github.com/luandersonarlindo/budget-app-vite/issues/14) |
| BL-14 | Decidir se o dividir é ligado para todos | Decisão registrada em [`../08-governanca-e-comunicacao.md`](../08-governanca-e-comunicacao.md); depende do BL-04 | P1 | 1 | KR1.1 | dividir | 09 | [#10](https://github.com/luandersonarlindo/budget-app-vite/issues/10) |
| BL-15 | Publicar o resultado da revisão de fora na página "Quem responde" | Texto atualizado em `src/components/legal/TrustPage.jsx`; depende do BL-04 | P1 | 1 | KR2.1 | segurança | 09 | [#15](https://github.com/luandersonarlindo/budget-app-vite/issues/15) |

**Total do trimestre:** 38 pontos (o BL-05 conta 1 ponto por vez).

## Depois do lançamento (não entram neste trimestre)

| Código | Item | Prior. | Observação |
|---|---|---|---|
| BL-20 | Testes 1 a 9 do [roteiro de validação](../../validacao/roteiro.md), na ordem | P0 depois do lançamento | Deve virar o O1 do próximo trimestre |
| BL-21 | Teste com quem usa leitor de tela no dia a dia | P1 | Parte do teste 9 do roteiro |
| BL-22 | Vídeo com Libras (RF-08) | P2 | Precisa de gravação e de intérprete; só se o responsável decidir |
| BL-23 | Aviso pelo WhatsApp (RF-31) | P2 | Exige a API paga; só se o responsável decidir |
| BL-24 | Revisão jurídica | P2 | Só com gatilho da regra do Formandos |
| BL-25 | Link só de leitura do resumo da semana (resto do RF-49) | P2 | Depende de servidor |
