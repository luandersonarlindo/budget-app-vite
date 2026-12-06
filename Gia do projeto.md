# Guia do Projeto (Iniciante em React)

## 1) O que é este projeto?

Este projeto é um **aplicativo de controle financeiro pessoal** feito com **React + Vite**, organizado em dois módulos:

**Dinheiro de casa**: um mês por vez, com quanto entra, os gastos por tipo (Contas da casa, Mercado e comida etc.), as contas a pagar e as parcelas. A pergunta central é "quanto sobra".

**Meu negócio**: vendas e gastos por período, "Fechar o dia", fiado ("Quem me deve") e lucro. Para quem é MEI, também DAS mês a mês e o teto anual. A pergunta central é "quanto lucrei".

Desde 2026-12-05 o app segue a regra do "app enxuto" ([docs/analise-essencia.md](docs/analise-essencia.md)): o que não serve a essas duas perguntas saiu ou ficou atrás do interruptor "Recursos em teste", em "Sobre e privacidade".

Arquivo principal da aplicação: [src/App.jsx](src/App.jsx)

---

## 2) Tecnologias usadas (resumo simples)

- **React**: cria a interface em componentes.
- **Vite**: ferramenta de desenvolvimento/build.
- **Tailwind CSS v4**: estilos utilitários (classes prontas).
- **shadcn/ui + Radix UI**: componentes visuais reutilizáveis (Button, Card, Select, Dialog, DropdownMenu, Progress, etc).
- **Gráficos sem biblioteca**: barras simples feitas com `div` e Tailwind ([BarList.jsx](src/components/patterns/BarList.jsx)). O Recharts saiu em 2026-12-05.
- **localStorage**: os lançamentos ficam primeiro no navegador; a cópia automática (opcional) sobe trancada para o servidor.
- **Hono, PostgreSQL (`pg`), Better Auth, Nodemailer e Zod**: a API, o banco, o login, os e-mails e a validação (ver seção 9.2).
- **Service worker, IndexedDB, Web Crypto e Web Speech**: APIs do próprio navegador para funcionar sem internet, avisar, criptografar a cópia e usar a voz (ver seção 9.1).

Arquivos importantes:
- Configuração do Vite: [vite.config.js](vite.config.js)
- Entrada da aplicação: [src/main.jsx](src/main.jsx)
- Estilos globais: [src/index.css](src/index.css)
- Dependências: [package.json](package.json)

---

## 3) Como o projeto foi estruturado

### Módulos (orquestração de telas)
- [src/components/BudgetModule.jsx](src/components/BudgetModule.jsx) — controla todas as telas de orçamentos
- [src/components/BusinessModule.jsx](src/components/BusinessModule.jsx) — controla todas as telas de negócio/períodos

### Views específicas de orçamento
Ficam em [src/components/budget](src/components/budget):
- `BudgetListView.jsx` — lista de meses ("Novo mês" e "Mais")
- `BudgetDetailView.jsx` — a tela do mês ("Sobra no mês", uma linha por tipo, extrato)
- `CategoryManagerView.jsx` — tipos de gasto
- `BillsPanel.jsx`, `InstallmentsPanel.jsx` — contas a pagar e parcelas ("3 de 12")
- `FirstMonth.jsx`, `GapPrompt.jsx`, `MonthPortrait.jsx` — primeiro mês, "Quanto você gastou nesses dias?" e o retrato do mês que passou
- `StatementImport.jsx` — importar extrato (CSV e OFX)

### Componentes de tela
Ficam em [src/components](src/components):
- `BudgetList.jsx`, `BudgetForm.jsx`
- `ExpenseList.jsx`, `ExpenseForm.jsx`
- `CategoryForm.jsx`
- `PeriodList.jsx`, `PeriodSummary.jsx`, `TopLists.jsx` (de onde vem e para onde vai o dinheiro, em barras), `ProfitByProduct.jsx`
- `IncomeList.jsx`, `ExpenseListBusiness.jsx`, `CloseDayCard.jsx` (Fechar o dia), `ReceivablesPanel.jsx` (Quem me deve)
- `DasPanel.jsx`, `MeiLimit.jsx`, `AnnualReport.jsx` — só para quem disse que é MEI
- `QuickAdd.jsx`, `MicButton.jsx` — anotar numa frase, também pela voz
- `AboutPage.jsx`, `BackupActions.jsx`, `PinSettings.jsx` — "Sobre e privacidade": cópia, planilhas, PIN, avisos e "Recursos em teste"

Outras pastas: [auth](src/components/auth) (entrar, conta e cofre), [legal](src/components/legal) (Privacidade, Termos, Quem responde), [sharing](src/components/sharing) (dividir por convite, nos recursos em teste), [showcase](src/components/showcase) (a vitrine) e [patterns](src/components/patterns) (peças de tela repetidas, como `BarList`, `RowActions` e `ScreenDialog`).

### Formulários do módulo Negócio
Ficam em [src/components/forms](src/components/forms):
- `PeriodForm.jsx`, `IncomeForm.jsx`, `ExpenseFormBusiness.jsx`

### Hooks (estado e lógica)
Ficam em [src/hooks](src/hooks):
- [`useBudgets`](src/hooks/useBudgets.js) — CRUD de orçamentos, categorias e despesas, persistência
- [`useCategories`](src/hooks/useCategories.js) — CRUD de categorias disponíveis
- [`useBusiness`](src/hooks/useBusiness.js) — CRUD de períodos, receitas e despesas do módulo Negócio

### Utilitários
Ficam em [src/utils](src/utils):
- [`formatters.js`](src/utils/formatters.js) — `formatCurrency`, `maskCurrency`, `parseUserValue`
- [`exportImport.js`](src/utils/exportImport.js) — `exportCSVBudgets`, `exportCSVBusiness`, `downloadCSV` (as planilhas)
- [`backup.js`](src/utils/backup.js) e [`importMerge.js`](src/utils/importMerge.js) — cópia de segurança em JSON: gerar, restaurar e juntar
- [`progressColor.js`](src/utils/progressColor.js) — `getProgressColor` (cor dinâmica das barras)
- regras do dia a dia em funções puras com teste ao lado (`*.test.js`): `installments.js`, `das.js`, `mei.js`, `closeDay.js`, `receivables.js`, `habit.js`, `offers.js`, `sync.js` e outras; a lista completa está no [README](README.md#estrutura)

### UI reutilizável (shadcn)
Fica em [src/components/ui](src/components/ui): Button, Card, Select, Progress, Dialog, Sheet, DropdownMenu, AlertDialog, etc.

---

## 4) Assuntos de React abordados neste projeto

## ✅ Componentização
A interface foi quebrada em partes menores e organizadas em camadas: módulos → views → componentes → UI.

Exemplo central: [src/App.jsx](src/App.jsx)

## ✅ Estado com `useState`
O projeto usa vários estados para controlar tela atual, item selecionado, edição e erros.

### O que é `useState`
`useState` é um **hook do React** que permite guardar informações dentro do componente que mudam com o tempo e fazem a tela atualizar automaticamente.

### Sintaxe básica
```jsx
const [valor, setValor] = useState(valorInicial)
```

### Exemplo: controle de tela
```jsx
const [tela, setTela] = useState('lista')
```
Quando `setTela('formulario')` é chamado, o React renderiza novamente mostrando o formulário.

### Forma recomendada para atualizar com base no valor anterior
```jsx
setNumero((anterior) => anterior + 1)
```

## ✅ Efeitos com `useEffect`
`useEffect` executa algo além de renderizar a UI — chamados de "efeitos colaterais".

No projeto ele é usado para **sincronizar o estado com o localStorage**:

```jsx
useEffect(() => {
  localStorage.setItem('budgets', JSON.stringify(budgets))
}, [budgets])
```

O segundo argumento `[budgets]` é a **lista de dependências**: o efeito só roda quando `budgets` muda.

## ✅ Memoização com `useMemo`
`useMemo` evita recalcular valores derivados toda vez que o componente renderiza.

No projeto é usado para calcular totais e dados de gráfico:

```jsx
const totals = useMemo(() => {
  const totalIncome = selectedPeriod.incomes.reduce((sum, item) => sum + item.value, 0)
  const totalExpense = selectedPeriod.expenses.reduce((sum, item) => sum + item.value, 0)
  return { income: totalIncome, expense: totalExpense, result: totalIncome - totalExpense }
}, [selectedPeriod])
```

Só recalcula quando `selectedPeriod` muda.

## ✅ Hooks customizados
A lógica de dados foi separada em hooks para deixar os componentes mais limpos:

- [`useBudgets`](src/hooks/useBudgets.js) — orçamentos, categorias, despesas
- [`useCategories`](src/hooks/useCategories.js) — categorias disponíveis
- [`useBusiness`](src/hooks/useBusiness.js) — períodos, receitas, despesas do negócio

## ✅ Fluxo por props
Componentes filhos recebem dados e funções por props (`onSave`, `onDelete`, `onEdit`, `onCopy`, `onSelect`).

## ✅ Persistência no navegador
Os dados são salvos no `localStorage` dentro dos hooks, nas chaves:
- `budgets` (os meses da casa)
- `categories` (os tipos de gasto)
- `businessPeriods` e `businessSettings` (períodos e ajustes do negócio, como MEI e taxa da maquininha)

Essas chaves entram na cópia automática e na cópia de segurança.

---

## 5) Exportar e importar dados

Fica num lugar só, em **Sobre e privacidade** ([BackupActions.jsx](src/components/BackupActions.jsx)), para os dois módulos:

- **Cópia de segurança (JSON)**: tudo, com senha opcional; pode ser restaurada ("Trocar tudo pela cópia") ou juntada. Uma cópia antiga de um módulo só ainda pode ser juntada.
- **Planilhas (CSV)**: abrem no Excel ou no Sheets.
- Ao juntar, os IDs são refeitos com `newId()` ([src/utils/id.js](src/utils/id.js)) para não colidir com os que já existem.

Onde fica cada parte:

```js
// src/utils/backup.js: a cópia de segurança (JSON)
saveBackup({ password })   // gera o arquivo, trancado se tiver senha
parseBackup(text)          // lê o arquivo e confere se é uma cópia do app
restoreBackup(backup)      // troca tudo pela cópia
mergeBackup(backup)        // junta a cópia com o que já está no aparelho

// src/utils/exportImport.js: as planilhas (CSV)
exportCSVBudgets(budgets, filename)
exportCSVBusiness(periods, filename)
```

---

## 6) Barras de progresso com cor dinâmica

A função `getProgressColor` em [`src/utils/progressColor.js`](src/utils/progressColor.js) é compartilhada entre `BudgetList` e `ExpenseList`:

```js
export function getProgressColor(percentual) {
  if (percentual >= 90) return '[&>div]:bg-red-500'   // vermelho
  if (percentual >= 70) return '[&>div]:bg-yellow-500' // amarelo
  return '[&>div]:bg-emerald-500'                      // verde
}
```

Centralizar aqui garante que os dois componentes sempre usem os mesmos limiares.

---

## 7) Gráficos (barras simples, sem biblioteca)

Até 2026-12-05 o app usava o Recharts (área, rosca e Pareto). Na revisão do "app enxuto", a conclusão foi que o problema não era o gráfico, e sim o jargão ("Pareto") e a aba separada. Os gráficos voltaram como **barras horizontais simples dentro das telas** ([BarList.jsx](src/components/patterns/BarList.jsx)):

- cada linha tem o nome e o valor escritos, e a barra embaixo, então nada depende só da cor;
- as barras ficam `aria-hidden`, e o leitor de tela lê a lista;
- valores negativos crescem para a esquerda a partir do zero.

Onde aparecem: o resumo do período (`PeriodSummary`), "de onde vem" e "para onde vai" (`TopLists`) e os tipos de gasto do mês (`BudgetDetailView`). As regras visuais estão em [docs/DESIGN.md](docs/DESIGN.md), seção Gráficos.

---

## 8) Como o app funciona (passo a passo)

1. A aplicação inicia em [src/main.jsx](src/main.jsx) e renderiza [`App`](src/App.jsx).
2. `App` exibe o menu e renderiza `BudgetModule` ou `BusinessModule` conforme o módulo ativo (chave `activeModule`).
3. Cada módulo controla sua própria navegação interna por telas usando `useState`.
4. Os hooks carregam dados do `localStorage` na inicialização e salvam automaticamente via `useEffect`.
5. Exportar gera um arquivo para download no browser. Importar lê um arquivo JSON e mescla os dados regenerando IDs.

---

## 9) Pontos didáticos para quem está começando em React

- **Separar UI de lógica**: UI em componentes, lógica em hooks.
- **IDs estáveis**: sempre crie IDs com `newId()` ([src/utils/id.js](src/utils/id.js)) e nunca referencie por índice de array. Não use `crypto.randomUUID()` direto: ele não existe em página sem HTTPS (por exemplo, aberta pelo IP da rede no celular) e quebrava a criação do mês.
- **Imutabilidade**: atualize arrays/objetos com `map`, `filter`, `...spread` — nunca mutação direta.
- **Utilitários puros**: funções sem efeito colateral ficam em `utils/` e são fáceis de testar.
- **Consistência**: um único `getProgressColor` serve dois componentes — evita divergência.

---

## 9.1) O que entrou depois (fases A a C) e o que dá para aprender

As novidades vieram das simulações de usuários ([docs/requisitos.md](docs/requisitos.md)). A lista de arquivos de `src/utils` com o papel de cada um está no [README](README.md#estrutura).

- **Atualizar estado a partir do anterior.** No "Fechar o dia", três vendas eram criadas chamando `addIncome` três vezes; só a última ficava, porque cada chamada partia da mesma lista antiga. A correção foi `addIncomes`, que usa `setPeriods((current) => ...)` e grava tudo de uma vez ([useBusiness.js](src/hooks/useBusiness.js)).
- **Funções puras fáceis de testar.** As regras novas ficam em `utils/` sem React: parcelas ([installments.js](src/utils/installments.js)), DAS ([das.js](src/utils/das.js)), frase longa do negócio ([quickEntry.js](src/utils/quickEntry.js)). O acerto entre duas pessoas (`split.js`) existiu e saiu no enxugamento de 2026-12-05.
- **Service worker** ([public/sw.js](public/sw.js)): um script que o navegador roda à parte da página. Ele guarda a página e os arquivos do build no cache para o site abrir sem internet, e mostra os avisos. Uma lição prática: o servidor mandava `Vary: Origin`, e sem `ignoreVary` o arquivo guardado não era encontrado e a tela ficava branca sem internet.
- **IndexedDB**: o service worker não enxerga o `localStorage`, então a página grava a lista de avisos no IndexedDB ([alerts.js](src/utils/alerts.js)) para ele ler.
- **Web Crypto**: a cópia com senha usa AES-GCM com chave tirada da senha por PBKDF2 ([backupCrypto.js](src/utils/backupCrypto.js)); o PIN guarda só o hash ([pin.js](src/utils/pin.js)).
- **Voz**: o microfone usa `SpeechRecognition` ([MicButton.jsx](src/components/MicButton.jsx)), sem biblioteca. O botão "Ouvir" (RF-13) existiu e foi retirado por decisão do responsável.
- **Página segura (HTTPS).** Service worker, avisos, `crypto.subtle` e instalação só existem em HTTPS ou `localhost`. O app confere `window.isSecureContext` e explica o motivo quando o recurso não está disponível, em vez de falhar calado.

---

## 9.2) O servidor, a conta e o cofre (etapas 1 a 8 do deploy)

O plano está em [docs/plano-deploy.md](docs/plano-deploy.md). Aqui vai o que ajuda a entender o código.

**Endereços** ([src/utils/route.js](src/utils/route.js), [src/Root.jsx](src/Root.jsx)): `/` é a vitrine, `/entrar` o login,
`/dashboard` o app, `/privacidade`, `/termos` e `/quem-responde` as páginas públicas. Não há biblioteca de rotas: `navigate()` usa o
`history.pushState`, e `useRoute()` escuta o `popstate`. A vitrine, o login e as páginas legais carregam com `lazy()`,
para o app do dia a dia não baixar esse código.

**API** ([server/app.js](server/app.js)): o Hono roda igual na Vercel ([api/index.js](api/index.js)) e no Docker
([server/dev.js](server/dev.js)). Cada rota valida o que chega com Zod ([server/schemas.js](server/schemas.js)) e consulta o banco com
`$1, $2…` ([server/db.js](server/db.js)). Nunca se monta SQL juntando texto.

**Login** ([server/auth.js](server/auth.js)): Better Auth com Google e e-mail com senha. Três detalhes vieram do Formandos:
- as origens confiáveis são **somadas**, nunca substituídas;
- o Google fica desligado nas prévias;
- o aceite dos termos é gravado pelo servidor, e não pelo aparelho.

Os erros chegam em inglês e viram português pelo código ([src/utils/authClient.js](src/utils/authClient.js)). O portão
([src/components/auth/AuthGate.jsx](src/components/auth/AuthGate.jsx)) exige login, mas deixa abrir sem internet quem já entrou no aparelho.

**Cofre** ([src/utils/vaultCrypto.js](src/utils/vaultCrypto.js), [src/utils/sync.js](src/utils/sync.js)): a lição mais importante é
**separar "entrar" de "destravar"**. Entrar (login) prova quem você é para o servidor. Destravar usa uma chave que o servidor nunca vê,
embrulhada por um código que só a pessoa tem. A sincronização decide entre enviar, substituir ou juntar com uma função pura
(`planSync`), testada à parte, porque juntar sempre faria os apagados voltarem.

**Testes com banco**: `TEST_DATABASE_URL=postgres://budget:budget@localhost:5435/budget npm test` roda também os testes da API
contra o Postgres do Docker; sem a variável, eles são pulados.

**Backup** ([scripts/backup.sh](scripts/backup.sh), [scripts/restore-check.sh](scripts/restore-check.sh)): `pg_dump` diário com 30 dias
de guarda. Uma lição prática: o Neon grava uma opção própria (`pg_attver`) em cada coluna, e a cópia só restaura num PostgreSQL comum
sem essas linhas.

**Segurança e LGPD**: [docs/auditoria-direitos/](docs/auditoria-direitos/) tem a política de segurança, os 93 controles, os riscos e a auditoria.

---

## 10) Resumo final

Este projeto reúne em um app real:

- componentes e módulos organizados em camadas;
- hooks customizados com persistência;
- formulários com validações;
- gráficos simples feitos à mão, acessíveis ao leitor de tela;
- cópia de segurança (JSON, com senha opcional) e planilhas (CSV);
- conta, servidor e cópia trancada (seção 9.2);
- componentes do shadcn/ui (DropdownMenu, Dialog, Sheet, Tabs);
- utilitários compartilhados entre componentes.

Se você está começando, o caminho sugerido é:
1. entender [`App.jsx`](src/App.jsx) e a navegação entre módulos;
2. ler [`BudgetModule.jsx`](src/components/BudgetModule.jsx) para entender o fluxo de telas;
3. estudar os hooks em [src/hooks](src/hooks) para entender onde os dados vivem;
4. por fim, explorar os componentes de apresentação em [src/components](src/components).

Para entender como o projeto é planejado e acompanhado (PMBOK, OKRs, backlog e sprints), veja [docs/projeto/](docs/projeto/README.md).