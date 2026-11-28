# Budget App (React + Vite)

Controle de dinheiro de casa e de pequeno negócio (MEI), feito para quem nunca usou um app de finanças. É gratuito, não tem propaganda, não pede cadastro e **não envia nada para servidor**: os dados ficam só no navegador do aparelho.

Site publicado: <https://luandersonarlindo.github.io/budget-app-vite/>

## O que o app faz

**Dinheiro de casa**
- Primeira tela com uma pergunta só: "Quanto entra neste mês?", com microfone para falar o valor.
- Lançamento rápido numa linha ("mercado 52,30"), digitado ou falado, e botão "Ouvir" que lê o lançamento e o saldo.
- Tipos de gasto (Essencial, Reserva, Lazer, ou os seus), contas a pagar com vencimento e conta fixa que se repete.
- Compra parcelada ("geladeira 3 de 12 250"), que passa sozinha para os meses seguintes e mostra quanto ainda falta.
- Mês novo automático no primeiro acesso do mês, já com as contas fixas e as parcelas.
- "Dividir as contas": quem pagou o quê e o acerto do mês entre duas pessoas ("Thaís deve R$ 80,00 a Rafael").
- Importar extrato do banco (CSV).

**Meu negócio**
- Vendas e gastos por período, frase longa no lançamento rápido ("vendi 3 marmitas de 18 pra Joana fiado").
- "Fechar o dia" por dinheiro, Pix e cartão, ou o total da semana depois de dias sem anotar.
- Fiado ("Quem me deve") com cobrança pelo WhatsApp.
- Painel do DAS (dia 20), com aviso de atraso e "Já paguei".
- Produto e custo em cada venda, com "Lucro por produto".
- Relatório do ano para a declaração do MEI (DASN-SIMEI).
- Gráficos de evolução e Pareto ("de onde vem / para onde vai mais dinheiro").

**Nos dois**
- Funciona sem internet depois do primeiro acesso e pode ser instalado na tela inicial (PWA).
- Avisos no celular (conta vencendo, DAS, fiado) e lembretes na agenda (.ics).
- Resumo da semana para mandar no WhatsApp.
- Cópia de tudo num arquivo, com senha opcional (AES-GCM), e "Restaurar cópia" que junta lançamento por lançamento.
- PIN opcional para abrir o site e botão "Sair rápido", para celular dividido.
- Letra grande (4 tamanhos), "Tela escura" com nome, botões com texto e contraste WCAG AA.

O que foi pedido, entregue e adiado está em [`docs/requisitos.md`](docs/requisitos.md) (seção "Situação").

## Tecnologias

- **React 19** e **Vite 7**.
- **Tailwind CSS v4** com **shadcn/ui + Radix UI**.
- **Recharts** para os gráficos.
- **localStorage** para os dados; **IndexedDB** só para a lista de avisos que o service worker lê.
- APIs do navegador, sem biblioteca extra: Service Worker, Notifications, Periodic Background Sync, Web Crypto (`crypto.subtle`), Web Speech (reconhecimento e leitura em voz alta), Web Share.

## Como executar

Pré-requisito: Node.js 20 ou mais novo.

```bash
npm install
npm run dev          # http://localhost:5173
```

Com Docker (branch `docker-local`):

```bash
docker compose up    # http://localhost:5173, com a pasta montada no container
```

Build de produção:

```bash
npm run build
npx vite preview --base /budget-app-vite/   # o build usa a base /budget-app-vite/ do GitHub Pages
```

Lint: `npm run lint`. Testes: `npm test`.

### HTTPS e o celular

Pelo IP da rede (`http://192.168...:5173`), o navegador não considera a página segura e desliga o service worker, os avisos, a instalação, a cópia com senha e o PIN. O resto do app funciona. Para testar esses recursos no celular, use o endereço publicado em HTTPS.

## Estrutura

```text
public/
  sw.js                  service worker escrito à mão: cache para uso sem internet e avisos
  manifest.webmanifest   nome, cores e ícones do app instalado
  icons/
src/
  main.jsx               entrada: tema, letra, service worker, avisos
  App.jsx                menu lateral, PIN e banners
  components/
    BudgetModule.jsx     telas do dinheiro de casa
    BusinessModule.jsx   telas do negócio
    budget/              mês: primeira tela, contas a pagar, parcelas, divisão, lembretes, extrato
    forms/               formulários do negócio
    ui/                  componentes shadcn
    ...                  lançamento rápido, microfone, fiado, DAS, fechar o dia, lucro por produto,
                         cópia, PIN, avisos, instalação
  hooks/
    useBudgets.js        meses, tipos de gasto e gastos; mês novo automático
    useBusiness.js       períodos, vendas e gastos do negócio
    useCategories.js     tipos de gasto disponíveis
  utils/                 funções puras, uma por assunto
docs/
  requisitos.md          levantamento de requisitos e situação de cada um
  simulacoes/            as 10 simulações de usuários que deram origem aos requisitos
  acessibilidade/        teste de contraste
```

Alguns arquivos de `src/utils` que valem conhecer:

| Arquivo | Para quê |
|---|---|
| `quickEntry.js` | entende "mercado 52,30" e "vendi 3 marmitas de 18 pra Joana fiado" |
| `installments.js` | parcelas: passar para o mês seguinte e saldo devedor |
| `autoMonth.js` | cria o mês novo com contas fixas e parcelas |
| `split.js` | acerto do mês entre duas pessoas |
| `alerts.js` | monta os avisos e grava no IndexedDB para o service worker |
| `das.js`, `closeDay.js`, `products.js`, `receivables.js` | regras do negócio |
| `backup.js`, `backupCrypto.js`, `importMerge.js` | cópia, senha e junção de cópias |
| `pin.js` | PIN (só o hash PBKDF2 fica salvo) e "Sair rápido" |
| `pwa.js` | registro do service worker e convite de instalação |
| `speech.js` | leitura em voz alta, com valores falados por extenso |
| `id.js` | IDs que funcionam mesmo sem HTTPS |

## Dados guardados no navegador

| Chave (`localStorage`) | Conteúdo |
|---|---|
| `budgets` | meses, com tipos de gasto, gastos, parcelas, divisão e quem pagou |
| `categories` | tipos de gasto disponíveis |
| `businessPeriods` | períodos do negócio, com vendas (fiado, produto, custo) e gastos |
| `dasPaid` | meses em que o DAS foi marcado como pago |
| `pinLock` | sal e hash do PIN (nunca o PIN) |
| `theme`, `fontSize`, `activeModule` | preferências de tela |
| `lastBackupAt`, `autoMonthDone`, `alertsEnabled` e avisos dispensados | controle interno |

O IndexedDB `budget-app-alerts` guarda a lista de avisos e quais já foram mostrados. Nada disso sai do aparelho, a não ser no arquivo de cópia que a própria pessoa salva.

## Testes

```bash
npm test             # roda todos uma vez (Vitest)
npm run test:watch   # roda de novo a cada mudança
```

São 88 testes em 11 arquivos, ao lado de cada função em `src/utils` (`*.test.js`). Eles cobrem:
- a frase longa do lançamento rápido;
- parcelas e mês automático;
- o acerto entre duas pessoas;
- DAS e avisos;
- fechar o dia, lucro por produto, fiado e relatório do ano;
- resumo da semana;
- cópia com senha, junção de cópias, PIN e IDs sem HTTPS;
- extrato do banco e agenda (.ics);
- datas, valores e voz.

O `src/test/setup.js` cria um `localStorage` em memória, zerado a cada teste. Na publicação (GitHub Actions), o `npm test` roda antes do build: se um teste falhar, o site não é atualizado.

Os testes não abrem o navegador. As telas foram conferidas à mão no Chrome.

## Observações

- `src/index.js` existe, mas não é usado (padrão antigo do CRA).
- O `npm run lint` acusa 5 erros antigos (4 em `src` e o `__dirname` em `vite.config.js`), em arquivos que não foram mexidos nas últimas fases.
