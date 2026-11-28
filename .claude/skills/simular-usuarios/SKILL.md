---
name: simular-usuarios
description: Simula como usuários reais reagiriam ao Budget App (controle de orçamento pessoal + gestão financeira de pequeno negócio) com muitas personas sintéticas (estilo MiroFish), entrevistas em 3 fases e rodadas de grupo onde as personas reagem umas às outras. Use quando pedirem "simular usuários", "testar com personas", "como as pessoas reagiriam ao app", "entrevista sintética", "prever adesão" ou "rodar a simulação". O resultado é especulação, não validação, e termina com um plano para validar com pessoas reais.
argument-hint: "[foco opcional, ex.: 'módulo Negócio' ou 'perda de dados'] [--personas N]"
---

# Simular usuários do Budget App

Simulação de reação de usuários com várias personas, inspirada no MiroFish (muitas personas que interagem), no Arness Stress Interview (entrevista em 3 fases com lentes adversariais) e no Mocked Persona Interview do Mycelium (disciplina contra viés de confirmação).

Tudo em português do Brasil. Contexto fixo: app web gratuito de controle financeiro, aberto pelo navegador (publicado no GitHub Pages), usado por brasileiros comuns, com foco em Pernambuco/Nordeste. Dois públicos:

- **Pessoa física** (módulo Orçamentos): quer saber para onde vai o salário do mês.
- **Pequeno negócio / MEI** (módulo Negócio): quer saber se o negócio dá lucro mês a mês.

## Regras de disciplina (não negociáveis)

1. **Espectro e condição de parada são definidos ANTES de gerar qualquer persona** e gravados no relatório antes das entrevistas. Nunca mude depois de ver os resultados.
2. **Perfil primeiro, entrevista depois.** As respostas têm que ser coerentes com o perfil. Não reescreva perfil para justificar resposta.
3. **Se quase todo mundo gostou, desconfie.** Mais de 80% de aprovação = personas simpáticas demais. Registre isso e refaça as personas críticas com mais viés adversarial.
4. **Não tire média das rejeições.** Uma rejeição forte de um perfil típico (assalariado comum, MEI que vende pelo WhatsApp) pesa mais que vários elogios de perfis de nicho (contador, usuário de planilha avançada).
5. **Se a condição de parada disparou, o resultado é REPROVADO.** Nada de "no geral positivo, com ressalvas".
6. **Tudo é especulação.** Cada conclusão leva o rótulo `[especulação]`. O relatório sempre termina com o que só usuários reais podem responder.
7. **Personas não sabem o que o código faz por dentro.** Elas reagem ao que um usuário vê e ouve, não a hooks, `localStorage`, componentes ou React. "Os dados ficam só neste navegador" é o que a persona entende; "localStorage" não.
8. **Comparação com concorrente é legítima.** Personas brasileiras conhecem app do banco (Nubank, Inter, Caixa), Mobills, Organizze, Minhas Economias, planilha do Google, caderninho e o app da maquininha. Deixe que comparem.

## Passo 0: Preparar

1. Leia o argumento: foco opcional e `--personas N` (padrão 16, mínimo 8, máximo 24).
2. Confirme que está na branch `docker-local` (`git branch --show-current`). Se não estiver, pare e pergunte ao usuário.
3. Suba o app no Docker: `docker compose up -d --build` e confira que `curl -s -o /dev/null -w "%{http_code}" http://localhost:5173/` devolve `200`. Se falhar, mostre `docker compose logs --tail 30` e pare.
4. Com o app no ar, percorra as telas reais (de preferência com a skill `claude-in-chrome`, em `http://localhost:5173/`): crie um orçamento, lance despesas, crie um período no Negócio, abra os gráficos e o menu Exportar / Importar. Anote o que um usuário vê (textos, botões, mensagens de erro, como fica no celular). Use isso para escrever o bloco **Produto**, não a sua memória do código. Ao terminar, limpe os dados de teste do navegador.
5. Crie a pasta `docs/simulacoes/AAAA-MM-DD/` (data de hoje). Se já existir, use sufixo `-2`, `-3`.
6. Leia `README.md` e `Gia do projeto.md` (visão geral, regras de negócio, exportar/importar, persistência, próximos passos). Se precisar confirmar o que a tela mostra, consulte `src/components/` (textos, botões, validações), mas traduza tudo para linguagem de usuário. Escreva `briefing.md` na pasta com três blocos:
   - **Problema** (sem citar o app): como brasileiros controlam dinheiro hoje (caderninho, planilha, app do banco, "olho o saldo e torço", anotar no bloco de notas, vender fiado, misturar dinheiro do negócio com o de casa, maquininha que mostra só o que entrou). Usado na Fase 1.
   - **Produto** em linguagem de usuário. Usado na Fase 2. Inclua pelo menos:
     - abre pelo navegador, sem cadastro, sem login, grátis;
     - **Orçamentos**: cria um orçamento com nome (ex.: "Jan-2026") e valor total; divide em categorias pela regra 50/20/30 (Gastos Essenciais, Prioridades Financeiras, Estilo de Vida) ou categorias próprias, com percentuais que precisam somar 100%; lança despesas com descrição, valor e status (Pendente, Pago, Cancelado; cancelada não conta no gasto); barras de progresso que ficam amarelas a partir de 70% e vermelhas a partir de 90%; mover despesa de categoria; copiar orçamento para o mês seguinte;
     - **Negócio**: cria períodos (ex.: "Jan-2025"); lança receitas e despesas com descrição e valor; vê resultado líquido e margem; gráficos de receitas vs despesas e evolução do resultado (todos / últimos 3 meses / último mês); Diagrama de Pareto mostrando quais receitas e custos concentram mais dinheiro; copiar período;
     - exportar backup (JSON) e planilha (CSV para Excel/Sheets), importar backup;
     - tema claro/escuro, funciona no celular.
   - **Pontos fracos conhecidos**: limitações reais. Usado na Fase 3. Seja honesto; confira no código se ainda valem. Base atual (revise a cada rodada):
     - os dados ficam **só naquele navegador, naquele aparelho**: limpar o navegador, usar aba anônima, trocar de celular ou formatar o PC apaga tudo, a menos que a pessoa tenha exportado o backup; não sincroniza celular e computador;
     - não tem login nem conta; não dá para dividir o orçamento com cônjuge/sócio;
     - despesas e receitas não têm **data** nem **dia de vencimento**; não há lembrete de conta a pagar;
     - não tem despesa **recorrente/fixa** (aluguel, internet): é preciso copiar o orçamento ou lançar de novo;
     - não importa extrato do banco nem conecta com Pix/cartão/maquininha; tudo é digitado à mão;
     - no Negócio, despesas e receitas não têm categoria nem status (pago/a receber); não há fiado/contas a receber, estoque ou separação pró-labore;
     - o Pareto agrupa pelo texto da descrição: "Gás" e "gás de cozinha" viram itens diferentes;
     - os gráficos seguem a ordem em que os períodos foram criados, não a data do nome;
     - importar backup **soma** aos dados existentes (importar duas vezes duplica tudo);
     - não tem busca nem filtro de despesas;
     - não tem metas de economia, relatório anual ou comparação entre meses no módulo Orçamentos;
     - erro de importação aparece numa janelinha de alerta do navegador;
     - interface mistura um pouco de inglês ("Finance Workspace").

## Passo 1: Pré-compromisso (antes de qualquer persona)

Monte o espectro e mostre ao usuário. Distribuição padrão para 16 personas (ajuste proporcionalmente para outro N; se houver foco, pode pesar mais o segmento do foco, mas mantenha pelo menos 2 personas por segmento):

| Segmento | Qtd | Variações obrigatórias |
|---|---|---|
| Pessoa física (Orçamentos) | 7 | jovem no primeiro emprego CLT, organizado; endividado/no vermelho (cartão, empréstimo); renda variável (motorista de app, freelancer, diarista); desconfiado ("o app do banco já mostra", "uso caderninho"); celular simples/internet ruim/pouca memória; com necessidade de acessibilidade (baixa visão, idoso, pouca leitura); curinga (alguém fora do perfil esperado, ex.: aposentado que sustenta a casa, casal que divide contas) |
| Pequeno negócio / MEI (Negócio) | 4 | vende comida/doce pelo Instagram e WhatsApp, mistura dinheiro de casa e do negócio; prestador de serviço (manicure, eletricista, cabeleireira); comércio com funcionário que já usa planilha ou caderno de fiado; cético que confia só no app da maquininha/banco |
| Quem já usa outra ferramenta | 2 | power user de planilha (Google Sheets com fórmulas); usuário de app pronto (Mobills, Organizze ou app do banco) |
| Quem recomenda | 2 | contador que atende MEIs; educador financeiro/criador de conteúdo que indica apps para seguidores |
| Quem cuida do dinheiro da casa | 1 | mãe/pai que administra o orçamento da família inteira e ajuda filho adulto |

Cada persona recebe uma **lente** (distribua de forma que todas apareçam, no mínimo 3 vezes cada):
- **Pragmático**: quer saber se economiza tempo ou dinheiro já no primeiro mês. Barreira prática de adoção (digitar tudo à mão, lembrar de abrir o app).
- **Cético**: confiança, perder os dados, "isso é golpe?", "quem fez isso?", privacidade financeira, "e se o site sair do ar".
- **Power user**: quer profundidade, encontra limites e casos de borda (recorrência, datas, vários cartões, sócios, relatórios).
- **Indiferente**: não vê problema a resolver, só entra se alguém insistir.

Depois defina a **condição de parada** com o usuário (use `AskUserQuestion`). Ofereça:
- "Se metade das pessoas físicas rejeitar a proposta central, REPROVADO."
- "Se 3 dos 4 donos de pequeno negócio rejeitarem, o módulo Negócio é REPROVADO."
- "Se o mesmo bloqueio aparecer em 5 ou mais personas, REPROVADO" (candidato óbvio: medo de perder os dados).

Grave espectro, lentes e condição de parada em `relatorio.md` (seção "Pré-compromisso") ANTES do Passo 2.

## Passo 2: Gerar perfis

Gere todos os perfis num só subagente (`Agent`, `subagent_type: general-purpose`) passando espectro, lentes e o bloco **Problema** do briefing. Cada perfil, um parágrafo: nome, idade, ocupação, cidade/bairro (Recife, Olinda, Jaboatão, Caruaru, Petrolina, interior), renda mensal e de onde vem, dívidas ou folga, celular/computador que usa, relação com tecnologia e com banco digital, como controla o dinheiro hoje, o que faria aderir ou abandonar, lente.

Salve em `personas.md`. Revise: se os perfis parecerem genéricos, todos de classe média com notebook ou todos simpáticos, peça uma nova versão com mais atrito e mais diversidade de renda.

## Passo 3: Entrevistas em 3 fases

Um subagente por persona, todos em paralelo na mesma mensagem. Para reduzir custo, use `model: "sonnet"` nos subagentes de persona. Cada subagente recebe o perfil e a instrução: "Você É esta pessoa. Responda em primeira pessoa, linguagem falada de Pernambuco quando natural, sem sair do personagem, sem ser educado demais. Fale de dinheiro como você fala na vida real. Se não se importaria, diga."

As fases revelam informação aos poucos. Continue o MESMO subagente com `SendMessage` entre fases para ele lembrar do que disse (carregue com `ToolSearch` se estiver adiado; se `SendMessage` não estiver disponível, crie um novo subagente e cole as respostas anteriores).

- **Fase 1, problema às cegas** (só o bloco Problema): como você controla seu dinheiro (ou o do negócio) hoje? O que mais irrita? Já chegou no fim do mês sem saber para onde foi o dinheiro? Já perdeu anotação, planilha ou dinheiro por desorganização? Usaria algo novo para isso?
- **Fase 2, revelação** (bloco Produto): primeira reação. O que você faria primeiro? O que não entendeu (regra 50/20/30, margem, Pareto, exportar JSON)? Como seria seu primeiro uso, no celular ou no computador? Lançaria as despesas todo dia? O que falta?
- **Fase 3, pontos fracos** (bloco Pontos fracos + o que a própria persona criticou): isso faz você desistir? Saber que os dados ficam só no aparelho muda algo? Faria backup? Voltaria para o caderno/planilha/app do banco? Recomendaria para alguém? Nota de 0 a 10 de chance de ainda estar usando daqui a 3 meses.

Salve as transcrições completas em `entrevistas.md`, organizadas por persona.

## Passo 4: Rodadas de grupo (o que aproxima do MiroFish)

Simula um grupo de WhatsApp "Finanças em Dia – PE" (comunidade de pessoas e pequenos empreendedores que trocam dicas de dinheiro) depois que o educador financeiro postou o link do app. Use os mesmos subagentes das entrevistas.

1. **Rodada 1**: cada persona escreve UMA mensagem para o grupo sobre o app (pode ser reclamação, dúvida, elogio, print descrito em texto, meme, comparação com outro app, silêncio = "não postaria nada").
2. Monte o feed com todas as mensagens, em ordem aleatória, com nome e papel de quem postou.
3. **Rodada 2**: mande o feed para cada persona. Ela responde a uma ou duas mensagens, ou ignora. Pergunte também: "Sua opinião sobre o app mudou depois de ler o grupo? De quanto para quanto (0 a 10)?"
4. **Rodada 3**: repita com o feed acumulado. Foco em quem convenceu quem.

Salve o feed completo em `grupo.md` e registre a mudança de nota de cada persona (Fase 3 → Rodada 2 → Rodada 3).

Influência a observar: educador financeiro e contador puxando adesão; céticos espalhando medo de golpe ou de perder dados; comparações com Mobills/app do banco; dúvidas repetidas que indicam falha de onboarding (ex.: "o que é Pareto?", "precisa criar conta?", "onde salva?").

## Passo 5: Síntese honesta

Faça a síntese você mesmo (agente principal), lendo `entrevistas.md` e `grupo.md`. Escreva em `relatorio.md`, nesta ordem:

```
# Simulação de usuários do Budget App [especulação]
Data · N personas · foco · modelo das personas

## Resultado: APROVADO / REPROVADO
Condição de parada (texto exato do pré-compromisso) e se disparou, com evidência.

## Pré-compromisso
Espectro, lentes e condição de parada (gravados antes das entrevistas).

## Adesão prevista por segmento
Tabela: segmento, nota média, quantos usariam, quantos abandonariam, motivo principal.

## Funcionalidades mais e menos valorizadas
Orçamento mensal, regra 50/20/30, categorias próprias, status de despesa, mover/copiar,
períodos do negócio, resultado e margem, gráficos, Pareto, exportar/importar, tema escuro.

## Atritos de uso
Do mais citado ao menos citado, com quem citou.

## O que faria abandonar / recomendar

## Dinâmica do grupo
Mudanças de opinião, quem influenciou quem, dúvidas repetidas.

## Sinais adversariais
As rejeições, uma por uma. Não suavize.

## Sinal de alerta de viés
Percentual de aprovação. Se passou de 80%, diga que as personas provavelmente estão simpáticas demais.

## Recomendações
Tabela: #, módulo (Orçamentos/Negócio/Geral), mudança sugerida, tipo (adicionar/mudar/remover),
motivo, quantas personas sustentam, onde mexer no código (opcional, ex.: `src/hooks/useBudgets.js`).

## Comparação com o MiroFish (se existir)
Se existir `/home/luan/Documentos/Projetos/MiroFish/resultados-budget-app/` (ou outra pasta
de resultados do Budget App dentro de MiroFish), compare: onde concordam, onde divergem.
Concordância entre os dois NÃO é validação, os dois são LLM.

## O que só usuários reais respondem
Perguntas abertas + plano curto de validação: quem entrevistar (5 pessoas físicas de rendas
diferentes, 3 MEIs, 1 contador), quais 5 perguntas fazer, qual teste de usabilidade rodar
(ex.: "crie o orçamento deste mês e lance 3 despesas no celular, sem ajuda", cronometrado,
e "agora troque de navegador e encontre seus dados").
```

## Passo 6: Fechar

Mostre ao usuário: resultado (aprovado/reprovado), 3 achados principais, número de recomendações, caminho da pasta. Pergunte se pode parar o container (`docker compose down`). Não faça commit; o usuário decide.

## Erros

- **Persona sai do personagem** (vira assistente, fica educada demais, cita código ou termos técnicos como localStorage/React): reenvie a mensagem reforçando perfil e lente. Se falhar de novo, registre a lacuna no relatório e siga.
- **Subagente falha**: tente uma vez com prompt mais curto. Se falhar, pergunte ao usuário se pula a persona.
- **Pontos fracos desatualizados**: se o código mostrar que algum ponto fraco do Passo 0 já foi resolvido (ex.: passou a ter data nas despesas ou login), tire do briefing e anote no relatório. Não apresente às personas limitação que não existe mais.
- **Custo**: cada persona gera cerca de 6 chamadas (3 fases + 3 rodadas). Com 16 personas, cerca de 100 chamadas. Avise o usuário antes de passar de 16 personas.
