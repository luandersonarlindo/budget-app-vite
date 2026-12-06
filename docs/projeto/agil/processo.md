# Processo ágil: Scrum solo

2026-12-06 · decidido pelo responsável: Scrum solo, sprints de 2 semanas, pontos de Fibonacci

O Scrum foi adaptado para uma pessoa só (princípio "adaptar ao contexto" do PMBOK 7ª): sem daily, sem Scrum Master separado, com cerimônias curtas e escritas.

## Papéis

| Papel no Scrum | Quem | O que faz aqui |
|---|---|---|
| Product Owner | Responsável | Ordena o backlog, define a meta do sprint, aceita ou recusa o que foi entregue |
| Time de desenvolvimento | Responsável, com a IA de apoio | Faz os itens; a IA escreve, testa e confere, e o responsável revisa |
| Scrum Master | Responsável, com este documento | Guarda o processo; a IA lembra as regras (critério de pronto, app enxuto, `main`) |

## Ciclo de 2 semanas

Os sprints começam na segunda-feira e terminam no domingo da semana seguinte.

| Cerimônia | Quando | Duração | Resultado |
|---|---|---|---|
| Planejamento | Segunda do início | até 30 min | Meta do sprint ligada a um KR; itens escolhidos dentro da capacidade; milestone no GitHub ([modelo](modelos/planejamento.md)) |
| Acompanhamento | Quando trabalhar | — | Mover o cartão no quadro (no lugar da daily) |
| Revisão | Último dia | até 20 min | O que ficou pronto pelo [critério](../07-qualidade.md); demonstração no app; KRs atualizados ([modelo](modelos/revisao.md)) |
| Retrospectiva | Logo depois da revisão | até 15 min | O que foi bem, o que não foi e o que muda; linhas novas nas [lições aprendidas](../10-licoes-aprendidas.md) ([modelo](modelos/retrospectiva.md)) |
| Refinamento do backlog | No meio do sprint | até 20 min | Itens do próximo sprint prontos para começar |

## Critério de pronto para começar

Um item só entra num sprint se:

1. diz **o que** muda para a pessoa (ou para o projeto) em uma frase;
2. tem **critério de aceite** que dá para conferir;
3. diz **qual KR** ele ajuda;
4. tem **estimativa** em pontos;
5. se for função nova, responde "serve à essência? quanto ocupa na tela?" e **o responsável decidiu** que entra (regra do app enxuto);
6. cabe num sprint (8 pontos no máximo; acima disso, dividir).

## Critério de pronto

Ver [Qualidade](../07-qualidade.md#critério-de-pronto-definition-of-done).

## Estimativa

| Pontos | Tamanho | Exemplo neste projeto |
|---|---|---|
| 1 | Minutos a 1 hora | Teste de restauração do backup com o script pronto |
| 2 | Algumas horas | Ver uma tela no navegador e corrigir detalhes |
| 3 | Meio dia a 1 dia | Estimativa de custo para mil usuários |
| 5 | 1 a 2 dias | Auditoria interna de um ciclo |
| 8 | Vários dias | D7 opção C (troca de chave, código falado, junção de três lados) |

- **Velocidade:** a soma dos pontos prontos por sprint. Os sprints 00 a 05 não têm pontos (não havia estimativa).
- A capacidade do Sprint 06 é um chute de 15 pontos. A partir do Sprint 08, ela passa a ser a média dos dois sprints anteriores.

## Ligação com os OKRs

- A meta de cada sprint cita pelo menos um KR de [`../03-okrs.md`](../03-okrs.md).
- Na revisão, os KRs tocados ganham o número novo.
- Na revisão do meio e do fim do trimestre, cada KR recebe a nota de 0,0 a 1,0.

## Quadro

Markdown e GitHub andam juntos:

- [`backlog.md`](backlog.md) é a fonte da ordem e das decisões.
- O GitHub Projects é o quadro do dia a dia: Backlog → Sprint → Fazendo → Revisão → Feito.
- Cada item tem o mesmo código nos dois lugares (BL-NN).
