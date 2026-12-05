# Validação com pessoas reais: kit pronto para usar

2026-12-05 · passo 9 de "Próximos passos" em `docs/requisitos.md`

> **Adiado em 2026-12-05:** o app ainda não foi lançado e só o responsável tem acesso. O kit fica pronto para depois do lançamento, a ser usado com o app enxuto (`docs/analise-essencia.md`). O teste 5 (dividir) depende dos "Recursos em teste".

As 20 simulações (320 personas) são especulação. Este kit serve para confirmar ou derrubar o que elas previram, com poucas pessoas de verdade. **Dez pessoas reais valem mais do que as 320 personas.**

## Antes de começar

### 1. Qual versão testar

A produção (https://budget-app-vite-chi.vercel.app) está **37 commits atrás** da `docker-local`. Ela ainda não tem os passos 4 a 8: o exemplo sem conta, o código por e-mail, o "quanto gastou nesses dias", o lucro de verdade, o DAS, as metas e o dividir.

| Opção | Bom | Ruim |
|---|---|---|
| **A. Levar a `docker-local` para a `main` antes** | As pessoas testam o app de hoje, no próprio celular e com HTTPS | É uma decisão sua: a regra atual é não mexer na `main`. O banco do Neon recebe as tabelas novas no build |
| B. Testar no seu computador, com a pessoa ao lado | Não mexe na produção | Sem HTTPS pelo IP da rede: o PIN, a cópia, os avisos e o modo sem internet não funcionam no celular dela |
| C. Testar a produção como está | Nada a fazer | Mede um app que já mudou; os testes 5, 11 e parte do 1 perdem o sentido |

**Recomendação:** A, depois da revisão de fora (D7) se você quiser incluir o teste 5 (dividir). Sem a revisão, dá para fazer A e deixar o teste 5 para depois.

### 2. Regras de cada sessão

- **Conta de teste, nunca a da pessoa:** crie antes `teste01@...`, `teste02@...` e entregue a senha. Os dados de dinheiro podem ser inventados ("faça de conta que ganhou R$ 1.500").
- **Não ajude.** Se a pessoa perguntar "onde aperto?", responda "onde você acha?". Só ajude depois de 3 minutos parada, e anote que ajudou.
- **Não explique o app antes.** Diga só: "É um app para anotar o dinheiro da casa. Quero ver onde ele é difícil, não testar você."
- **Peça para pensar em voz alta:** "Vá falando o que está pensando."
- **Use o celular dela**, no navegador que ela já usa.
- **Anote o que ela faz, não o que ela diz que faria.** Uma pessoa dizer "eu usaria" não vale como resultado.
- Sessão de até 30 minutos. Ao fim, apague a conta de teste.

### 3. Consentimento (ler em voz alta e pedir o "sim")

> "Estou testando um app que eu fiz, para anotar o dinheiro da casa e do negócio. Vou pedir para você fazer algumas coisas no seu celular, com uma conta de teste, sem seus dados de verdade. Vou anotar onde você travou, sem seu nome: no papel você vira 'pessoa 3'. Se eu quiser gravar a tela, pergunto antes. Você pode parar quando quiser, sem precisar explicar. Posso começar?"

Anote a data e o "sim". Não fotografe o rosto nem guarde o número da pessoa depois do teste (LGPD: só o necessário).

### 4. Mensagem para convidar (WhatsApp)

> "Oi, [nome]! Estou fazendo um app para anotar o dinheiro da casa e preciso ver se ele é fácil de verdade. Leva uns 20 minutos, no seu celular, com dados de mentira. Você topa me ajudar? Pode ser [dia] na [lugar]."

## Os testes, por ordem de importância

Cada teste diz quem chamar, o que pedir, o que conta como "conseguiu" e o que as simulações previram. O resultado vai na ficha (mais abaixo) e no resumo (no fim).

### Teste 1. Primeiro uso (o mais importante)

- **Quem:** 5 pessoas com mais de 60 anos e 5 que leem pouco.
- **Tarefas, uma por vez:**
  1. "Abra este link" (a vitrine) "e veja se o app serve para você." *Conta se ela achar "Ver um exemplo antes, sem criar conta".*
  2. "Entre com esta conta." (entregue o e-mail e a senha)
  3. "Diga quanto entrou este mês: R$ 1.500."
  4. "Anote que você gastou R$ 52,30 no mercado hoje."
  5. "Quanto sobrou no mês?"
- **Conseguiu:** fez a tarefa sozinha, em até 3 minutos.
- **Previsto:** na S2-3, 94% de sucesso nas tarefas; 14 de 16 se confundiam com os tipos 50/20/30 (trocados por tipos da vida real no RF-09). Na série 1 (S8), nenhum dos 4 idosos conseguiu lançar.
- **Pergunta final (aberta):** "O que foi mais difícil?"

### Teste 2. Retenção em 30 dias

- **Quem:** as 10 pessoas do teste 1 que aceitarem continuar, agora com uma conta delas.
- **Como:** no fim do teste 1, ofereça o lembrete na agenda (ele aparece sozinho no app). Combine uma mensagem sua no dia 7 e no dia 30: "Ainda está anotando?" Não lembre de anotar: o app é que tem de lembrar.
- **Medida:** no dia 30, quantas anotaram em pelo menos 3 das 4 semanas. Peça para a pessoa abrir o app e contar quantos dias têm lançamento.
- **Previsto:** na S2-5, 4 de 16 pararam (na série 1, 14 de 16). Só 1 anotava com regularidade.

### Teste 3. Entrar e ligar a cópia (substitui o antigo "criar conta opcional")

- **Quem:** as mesmas 10, no fim do teste 1.
- **Tarefa:** não peça nada. Depois de 5 minutos de uso, veja se ela aceita "Ligar a cópia" quando o app oferecer, e se guarda o código de recuperação (como guardou: print, papel, WhatsApp para si mesma).
- **Previsto:** na S2-8, só 8 de 16 ligariam a cópia.

### Teste 4. Recuperar a conta num celular novo

- **Quem:** 5 pessoas com mais de 50 anos que fizeram o teste 3 e ligaram a cópia.
- **Tarefa:** uma semana depois: "Faça de conta que perdeu o celular. Neste aqui" (outro aparelho ou outro navegador) "traga seus lançamentos de volta."
- **Conseguiu:** os lançamentos voltaram sem a sua ajuda, pelo código de recuperação ou pela pessoa de confiança.
- **Previsto:** na S2-8, quem tinha ligado a cópia recuperou tudo (8 de 8). Esta é a melhor nota das simulações e a mais otimista.

### Teste 5. Casais e sócios (dividir)

- **Quem:** 3 casais e 2 duplas de sócios (ou dono e quem fica no caixa).
- **Como:** **entreviste cada um separado, antes**: "O que você poria no 'Só meu'? O que você não quer que a outra pessoa veja?" Depois, um cria a casa ou o negócio em "Minha conta" e manda o convite; o outro entra pelo próprio celular. Cada um lança 10 gastos.
- **Medidas:**
  - Quantos dos 10 lançamentos foram para o lado errado ("Dividido" quando era "Só meu", ou o contrário).
  - Se o convite deixou claro o que a outra pessoa veria, antes de aceitar.
  - Depois de uma semana, separados: "Continuam dividindo? Por quê?"
- **Previsto:** na S2-9, 9 de 16 dividiriam, mas só 5 com alguém que aceita. Ninguém confiava por inteiro que o "Só meu" é invisível.
- **Cuidado:** só faça depois de decidir sobre a revisão de fora (D7). Não chame casais em que um controla o dinheiro do outro (teste 6).

### Teste 6. Violência patrimonial

- **Quem:** 2 ou 3 assistentes sociais (CRAS ou CREAS).
- **Como:** mostre o PIN, a saída rápida, o "Só meu", o convite e o "Sair" (que não avisa ninguém). Pergunte: "Em que situação isso ajuda uma mulher? Em que situação isso pode ser usado contra ela?"
- **Previsto:** na S2-9, a persona assistente social (P15) só indicaria com saída em segredo, convite sem rastro, PIN ligado, "Só meu" como padrão, apagar a conta de verdade e uma auditoria de fora. Desses, só a auditoria de fora ainda falta.

### Teste 7. Celular dividido

- **Quem:** 3 pessoas que dividem o celular com outra pessoa da casa. Junte com o teste 6 se possível.
- **Tarefa:** ligar o PIN, ir para o WhatsApp e voltar ao app depois de 2 minutos. Ver um aviso na tela bloqueada.
- **Conseguiu:** o app pediu o PIN de novo, e o aviso não mostrou nome nem valor.
- **Previsto:** na S2-4, 12 de 16 reclamavam do aviso com nome e valor (resolvido no RF-53).

### Teste 8. O que já existe e ninguém acha

- **Quem:** 3 pessoas com celular simples e cheio, sem ajuda.
- **Tarefas:** abrir o app no modo avião e lançar um gasto; pôr o lembrete na agenda; lançar um gasto falando (microfone); baixar a planilha.
- **Previsto:** na S2-10, 3 pessoas pediram recursos que já existiam.

### Teste 9. Leitor de tela e contraste

- **Quem:** 1 ou 2 pessoas que usam TalkBack ou VoiceOver no dia a dia (associação de cegos da região).
- **Tarefa:** a mesma do teste 1. Anote onde o leitor lê algo que não faz sentido.

## Ficha de observação (uma por pessoa)

```
Pessoa nº: ___   Data: ___   Idade: ___   Celular: ___________   Lê bem? sim / pouco
Consentimento lido e "sim" dado: [ ]

Tarefa | Conseguiu sozinha? | Tempo | Onde travou (o que disse e fez) | Ajudei? 
-------|--------------------|-------|---------------------------------|--------
1.1    |                    |       |                                 |
1.2    |                    |       |                                 |
...

Frase que marcou (palavras dela): ______________________________
O que foi mais difícil (resposta dela): ________________________
```

## Resumo dos resultados (preencher ao fim de cada teste)

| Teste | Pessoas | Previsto pelas simulações | O que aconteceu | Confirmou? | O que mudar no app |
|---|---|---|---|---|---|
| 1. Primeiro uso | 10 | 94% das tarefas (S2-3) | | | |
| 2. Retenção 30 dias | 10 | 12 de 16 continuam (S2-5) | | | |
| 3. Ligar a cópia | 10 | metade liga (S2-8) | | | |
| 4. Recuperar a conta | 5 | todos que ligaram recuperam (S2-8) | | | |
| 5. Casais e sócios | 10 | 5 de 16 dividem de fato (S2-9) | | | |
| 6. Assistentes sociais | 2–3 | faltava só a auditoria de fora | | | |
| 7. Celular dividido | 3 | PIN e aviso neutro bastam | | | |
| 8. O que ninguém acha | 3 | 3 pediram o que já existe (S2-10) | | | |
| 9. Leitor de tela | 1–2 | (sem previsão) | | | |

**Como decidir:** um problema que aparece em 2 ou mais pessoas reais vale mais do que qualquer contagem de personas. Leve cada um para `docs/requisitos.md` como requisito novo ou como mudança, com a origem "teste real, data, pessoas nº".
