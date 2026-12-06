# Gestão do projeto Budget App

2026-12-06 · responsável: Luanderson Arlindo de Oliveira

Esta pasta junta a gestão do projeto num lugar só. Ela segue o **PMBOK** de forma híbrida: os princípios e os 8 domínios de desempenho da 7ª edição, mais os artefatos clássicos da 6ª que ajudam um projeto de uma pessoa (termo de abertura, partes interessadas, EAP, riscos, lições aprendidas). O ritmo de trabalho é **Scrum solo** em sprints de 2 semanas, e cada sprint persegue um **OKR**.

**Regra de ouro:** estes documentos apontam para os que já existem, sem copiar. Os requisitos continuam em [`../requisitos.md`](../requisitos.md), os riscos de segurança em [`../auditoria-direitos/riscos.md`](../auditoria-direitos/riscos.md) e o design em [`../DESIGN.md`](../DESIGN.md).

## Por onde começar

1. [Termo de abertura](01-termo-de-abertura.md): por que o projeto existe e o que é sucesso.
2. [OKRs](03-okrs.md): o que estamos perseguindo neste trimestre.
3. [Backlog](agil/backlog.md) e [sprint atual](agil/sprints/sprint-06.md): o que está sendo feito agora.

## Documentos

| # | Documento | Para que serve |
|---|---|---|
| 01 | [Termo de abertura](01-termo-de-abertura.md) | Propósito, objetivos, escopo em alto nível, premissas, restrições e critérios de sucesso |
| 02 | [Partes interessadas](02-partes-interessadas.md) | Quem é afetado pelo projeto e como cada um é envolvido |
| 03 | [OKRs](03-okrs.md) | Objetivos e resultados-chave do trimestre (dez/2026 a fev/2027) e a nota do ciclo anterior |
| 04 | [Escopo e EAP](04-escopo-e-eap.md) | O que está dentro e fora, e a estrutura analítica do projeto |
| 05 | [Cronograma e marcos](05-cronograma-e-marcos.md) | Linha do tempo real e roteiro até o lançamento |
| 06 | [Riscos do projeto](06-riscos-do-projeto.md) | Riscos de gestão (os de segurança ficam na auditoria) |
| 07 | [Qualidade](07-qualidade.md) | Critério de pronto e como a qualidade é conferida |
| 08 | [Governança e comunicação](08-governanca-e-comunicacao.md) | Quem decide o quê, registro de decisões, branches e deploy |
| 09 | [Recursos e custos](09-recursos-e-custos.md) | Pessoas, ferramentas e quanto custa manter |
| 10 | [Lições aprendidas](10-licoes-aprendidas.md) | O que funcionou e o que não funcionou, sprint a sprint |
| — | [Processo ágil](agil/processo.md) | Como o Scrum solo funciona aqui |
| — | [Backlog](agil/backlog.md) | Tudo o que falta, em ordem de prioridade |
| — | [Sprints](agil/sprints/) | Sprints 00 a 05 (reconstituídos) e 06 em diante |
| — | [Modelos](agil/modelos/) | Planejamento, revisão e retrospectiva |

Quadro do dia a dia: [GitHub Projects, "Budget App — Sprints"](https://github.com/users/luandersonarlindo/projects/2), ligado ao backlog. Veja [Governança](08-governanca-e-comunicacao.md#quadro-no-github).

## Os 8 domínios de desempenho (PMBOK 7ª) e onde cada um está

| Domínio | Pergunta | Onde está |
|---|---|---|
| Partes interessadas | Quem importa e como envolver? | [02](02-partes-interessadas.md), [`../validacao/roteiro.md`](../validacao/roteiro.md) |
| Equipe | Quem faz e como trabalha? | [08](08-governanca-e-comunicacao.md), [processo ágil](agil/processo.md) |
| Abordagem de desenvolvimento e ciclo de vida | Preditivo, ágil ou híbrido? | [processo ágil](agil/processo.md), [05](05-cronograma-e-marcos.md) |
| Planejamento | O que, quando e com que recursos? | [01](01-termo-de-abertura.md), [04](04-escopo-e-eap.md), [05](05-cronograma-e-marcos.md), [09](09-recursos-e-custos.md) |
| Trabalho do projeto | Como o trabalho flui no dia a dia? | [backlog](agil/backlog.md), [sprints](agil/sprints/), [08](08-governanca-e-comunicacao.md) |
| Entrega | O que é entregue e com que qualidade? | [07](07-qualidade.md), [`../requisitos.md`](../requisitos.md), [`../plano-deploy.md`](../plano-deploy.md) |
| Medição | Como sabemos se está dando certo? | [03](03-okrs.md), revisões dos sprints |
| Incerteza | O que pode dar errado ou mudar? | [06](06-riscos-do-projeto.md), [`../auditoria-direitos/riscos.md`](../auditoria-direitos/riscos.md), [`../analise-essencia.md`](../analise-essencia.md) |

## Os 12 princípios (PMBOK 7ª) neste projeto

| Princípio | Como aparece aqui |
|---|---|
| Ser um administrador diligente | Dados das pessoas tratados com cuidado: criptografia no aparelho, LGPD, backup testado ([`../auditoria-direitos/`](../auditoria-direitos/)) |
| Criar um ambiente colaborativo | Uma pessoa com apoio de IA; as regras de trabalho estão escritas ([08](08-governanca-e-comunicacao.md)) |
| Engajar as partes interessadas | Simulações para ouvir cedo; testes com pessoas reais depois do lançamento ([02](02-partes-interessadas.md)) |
| Focar no valor | A essência "quanto sobra" e "quanto lucrei" decide o que entra ([`../analise-essencia.md`](../analise-essencia.md)) |
| Pensar de forma sistêmica | Cada função nova tira outra da tela ou vai para o "Mais" |
| Liderar | Quem decide é o responsável; a IA propõe e recomenda ([08](08-governanca-e-comunicacao.md)) |
| Adaptar ao contexto | PMBOK híbrido e Scrum solo, sem daily nem papéis que não fazem sentido para uma pessoa ([processo](agil/processo.md)) |
| Embutir qualidade | Critério de pronto com testes, lint, build e contraste ([07](07-qualidade.md)) |
| Navegar a complexidade | Decisões D1 a D9 registradas com o porquê ([`../requisitos.md`](../requisitos.md)) |
| Otimizar as respostas aos riscos | Duas matrizes: segurança e projeto ([06](06-riscos-do-projeto.md)) |
| Adaptabilidade e resiliência | O enxugamento de 2026-12-05 e os recursos congelados atrás de um interruptor |
| Habilitar a mudança | Retrospectiva a cada sprint ([lições](10-licoes-aprendidas.md)) |
