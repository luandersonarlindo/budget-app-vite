# Budget App (React + Vite)

Controle de dinheiro de casa e de pequeno negócio (MEI), feito para quem nunca usou um app de finanças. É gratuito, não tem propaganda, não pede cadastro e **não envia nada para servidor**: os dados ficam só no navegador do aparelho.

Site publicado: <https://luandersonarlindo.github.io/budget-app-vite/> (GitHub Pages). Endereço novo, na Vercel: <https://budget-app-vite-chi.vercel.app/> (a versão nova aparece depois do merge na `main`).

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
npm run build && npx vite preview                     # como na Vercel, na raiz "/"
BASE_PATH=/budget-app-vite/ npm run build && npx vite preview --base /budget-app-vite/   # como no GitHub Pages
```

O caminho base vem da variável `BASE_PATH` (padrão `/`). O workflow do GitHub Pages define `BASE_PATH=/budget-app-vite/`; a Vercel não precisa definir nada.

Lint: `npm run lint`. Testes: `npm test`.

## ☁️ Deploy na Vercel

O site é só frontend (por enquanto não há API nem banco; ver `docs/plano-deploy.md`). O `vercel.json` já traz tudo:
- o framework (Vite), o build (`npm run build`) e a pasta `dist`;
- os cabeçalhos de segurança;
- o cache certo para o service worker e para os arquivos do build.

### Criar o projeto

1. Em [vercel.com/new](https://vercel.com/new), importe o repositório `luandersonarlindo/budget-app-vite`.
2. **Framework Preset:** Vite (vem do `vercel.json`). Não mude o comando de build nem a pasta de saída.
3. **Nome do projeto:** `budget-app-vite`. Como `budget-app-vite.vercel.app` já estava ocupado, a Vercel deu **`https://budget-app-vite-chi.vercel.app`**. Esse endereço vai para o `VITE_MOVED_TO` do workflow do GitHub Pages e, na etapa de login, para o `BETTER_AUTH_URL`.
4. **Production Branch:** `main` (em *Settings > Git*). As outras branches viram *previews*, cada uma com um endereço próprio.
5. Não há variáveis de ambiente nesta etapa. Não defina `BASE_PATH` na Vercel: o site fica na raiz.

### Prévias (outras branches)

Cada branch enviada ao GitHub ganha uma prévia, por exemplo `https://budget-app-vite-git-docker-local-luanderson.vercel.app`. A Vercel protege as prévias com login (*Deployment Protection > Vercel Authentication*): só abre para quem está logado na conta. Para testar no celular:
- entre na Vercel pelo navegador do celular; ou
- use o botão **Share** da prévia no painel, que gera um link de acesso temporário.

Não desligue a proteção só para testar. O manifest é pedido com `crossorigin="use-credentials"`, para o convite de instalar funcionar também na prévia protegida.

### Cabeçalhos de segurança (`vercel.json`)

| Cabeçalho | Valor | Por quê |
|---|---|---|
| `Content-Security-Policy` | só `'self'`; estilos inline liberados; `frame-ancestors 'none'` | o app não carrega nada de fora. Os estilos inline são dos gráficos (Recharts) e dos componentes Radix |
| `X-Frame-Options` | `DENY` | ninguém coloca o site dentro de outro (clickjacking) |
| `X-Content-Type-Options` | `nosniff` | o navegador não "adivinha" o tipo dos arquivos |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | links para o WhatsApp e o Google não levam o endereço completo |
| `Permissions-Policy` | microfone só no próprio site; câmera, localização e pagamento desligados | o microfone é do lançamento falado |
| `Strict-Transport-Security` | 2 anos, com subdomínios | sempre HTTPS |
| `Cross-Origin-Opener-Policy` | `same-origin` | isola a janela do site |

O `sw.js` vai com `Cache-Control: no-cache`, para o celular pegar logo a versão nova do service worker. Os arquivos de `/assets/` têm hash no nome e vão com cache de um ano.

Se um dia o site passar a carregar algo de fora (uma fonte, um script, a API em outro domínio), a CSP vai bloquear e o console mostra `Refused to load...`. Nesse caso, acrescente a origem na diretiva certa do `vercel.json` (`connect-src` para a API, `font-src` para fontes).

### Mudança de endereço

Os dados ficam no `localStorage`, que é preso ao endereço. Quem usa o site em `luandersonarlindo.github.io/budget-app-vite/` **não vê os dados** no endereço da Vercel até salvar uma cópia lá ("Salvar cópia de tudo") e restaurar aqui ("Restaurar cópia"). O GitHub Pages continua no ar durante a mudança, com um aviso fixo no topo:
- o texto "O Budget App mudou de endereço";
- o botão "Salvar cópia agora" e o link para o endereço novo;
- os três passos para levar os dados.

O aviso aparece porque o workflow define `VITE_MOVED_TO` no build. Se a Vercel der outro nome ao projeto, troque esse valor no `.github/workflows/jekyll-gh-pages.yml`. No endereço novo, quem chega sem dados vê na tela inicial como trazer a cópia do endereço antigo.

### Diagnóstico rápido

| Sintoma | Causa provável |
|---|---|
| Tela branca e erro 404 em `/budget-app-vite/assets/...` | `BASE_PATH` definido na Vercel. Apague a variável e publique de novo. |
| Tela branca no GitHub Pages, com 404 em `/assets/...` | O workflow perdeu o `BASE_PATH: /budget-app-vite/` no passo de build. |
| `Refused to load ... because it violates the Content Security Policy` | Algo novo vindo de fora. Acrescente a origem na diretiva certa do `vercel.json`. |
| A versão nova não aparece no celular | O service worker antigo ainda está ativo. Feche todas as abas do site e abra de novo; o `sw.js` sem cache resolve na visita seguinte. |
| O aviso de mudança aponta para o endereço errado | `VITE_MOVED_TO` no workflow do GitHub Pages diferente do endereço real da Vercel. |
| O deploy de produção ainda mostra o site antigo | A Vercel publica a `main`. As mudanças da `docker-local` só aparecem em produção depois do merge na `main`. |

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
