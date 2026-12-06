# Escopo e EAP

2026-12-06 · PMBOK 6ª (gerenciamento do escopo) · os requisitos completos ficam em [`../requisitos.md`](../requisitos.md)

## Declaração de escopo

**O produto:** um caderno de contas no celular (PWA), em português do Brasil, com dois módulos separados: o dinheiro da casa e o do negócio. Funciona sem internet, com conta (obrigatória desde 2026-11-28) e cópia automática trancada no aparelho.

**Entregas do projeto:**
1. App web instalável (Vite + React), publicado na Vercel.
2. API (Hono numa Function da Vercel), banco Postgres no Neon e login com Better Auth.
3. Vitrine pública e páginas legais (Privacidade, Termos, Quem responde).
4. Documentação: requisitos, design, deploy, auditoria de segurança e LGPD, validação e esta gestão.

**Critérios de aceite:** o [critério de pronto](07-qualidade.md) em cada entrega, e a lista "pronto para lançar" (BL-01) para o lançamento.

## Fora do escopo

| Fora | Por quê |
|---|---|
| Mover dinheiro, Pix, conectar com banco (Open Finance) | Não é banco; não pede dados bancários ([`../../PRODUCT.md`](../../PRODUCT.md)) |
| Calcular imposto, multa ou enviar dados à Receita | Só registra; o DAS mostra a situação e aponta para o PGMEI (D8) |
| Importar relatórios das maquininhas (RF-20) | Descartado em 2026-11-28 |
| Botão "Ouvir" (RF-13) | Feito e retirado |
| Metas, dívidas, "Ajudei ou emprestei", acerto do mês (RF-17, RF-63, RF-18, RF-19) | Removidos no enxugamento de 2026-12-05 |
| Aviso pelo WhatsApp (RF-31) | Exige a API paga; fica para decisão futura |
| Vídeo com Libras (RF-08) | Precisa de gravação e de intérprete, não é código |

## EAP (estrutura analítica do projeto)

```
Budget App
├── 1. Casa
│   ├── 1.1 Meses e "Sobra no mês" (RF-58, RF-10, RF-16)
│   ├── 1.2 Anotar: lançamento rápido, voz, palpite do tipo (RF-01, RF-02, RF-09, RF-12)
│   ├── 1.3 Contas fixas, mês novo automático e parcelas (RF-11, RF-15)
│   ├── 1.4 Hábito: dias sem anotar e retrato do mês (RF-56, RF-57)
│   └── 1.5 Importar extrato (RF-21, RF-62)
├── 2. Negócio
│   ├── 2.1 Períodos, vendas e gastos, lucro de verdade (RF-59)
│   ├── 2.2 Fechar o dia e taxa da maquininha (RF-14, RF-60)
│   ├── 2.3 Fiado e encomenda com sinal (RF-61)
│   ├── 2.4 Só para MEI: DAS mês a mês, teto, relatório do ano (RF-64, RF-25)
│   └── 2.5 Congelados: comissão, cartão parcelado, semana a semana (RF-24, RF-26, RF-27)
├── 3. Conta e cópia
│   ├── 3.1 Login: Google, e-mail e senha, código por e-mail (RF-40)
│   ├── 3.2 Cofre criptografado e aparelhos (RF-39, RF-42)
│   ├── 3.3 Recuperação: código e pessoa de confiança (RF-43)
│   ├── 3.4 Baixar tudo e apagar a conta (RF-41)
│   └── 3.5 Proteção: PIN, avisos neutros, ofertas (RF-52, RF-53, RF-54, RF-55)
├── 4. Dividir (congelado nos "Recursos em teste")
│   ├── 4.1 Espaços, convites com código falado, papéis (RF-44, RF-45, RF-48, RF-50)
│   ├── 4.2 Histórico que ninguém apaga e provas (RF-46, RF-51)
│   └── 4.3 Troca de chave quando alguém sai (D7, opção C)
├── 5. Vitrine e páginas públicas
│   ├── 5.1 Vitrine e "Ver um exemplo" (RF-07)
│   └── 5.2 Privacidade, Termos, Quem responde (RNF-10, RNF-16)
├── 6. Plataforma
│   ├── 6.1 PWA: sem internet, instalar, avisos e lembrete na agenda (RNF-01, RF-29, RF-30)
│   ├── 6.2 Acessibilidade: contraste, letra grande, leitor de tela (RNF-02 a RNF-07)
│   ├── 6.3 Infra: Vercel, Neon, Docker local, migração
│   └── 6.4 Backup diário com restauração testada
├── 7. Segurança e LGPD
│   ├── 7.1 PSI, SoA, matriz de riscos
│   ├── 7.2 Auditoria interna (ciclos)
│   └── 7.3 Revisão de 2ª parte (D7) — pendente
└── 8. Gestão
    ├── 8.1 Requisitos e simulações
    ├── 8.2 Esta pasta: PMBOK, OKR, Scrum
    └── 8.3 Validação com pessoas reais (depois do lançamento)
```

## Dicionário resumido

| Pacote | Entrega | Onde está | Situação |
|---|---|---|---|
| 1 Casa | Telas do mês e do lançamento | `src/components/budget/`, `src/components/QuickAdd.jsx` | Feito |
| 2 Negócio | Telas do período, fechar o dia, fiado, DAS | `src/components/BusinessModule.jsx`, `CloseDayCard.jsx`, `DasPanel.jsx` | Feito; 2.5 congelado |
| 3 Conta e cópia | Login, cofre, recuperação | `server/auth.js`, `server/vault.js`, `src/utils/sync.js`, `src/utils/vaultCrypto.js` | Feito |
| 4 Dividir | Espaços divididos | `server/spaces.js`, `src/utils/spaces.js`, `src/components/sharing/` | Feito e congelado; falta 7.3 |
| 5 Vitrine | Página inicial e legais | `src/components/showcase/`, `src/components/legal/` | Feito |
| 6 Plataforma | PWA, a11y, infra, backup | `public/sw.js`, `scripts/`, `docker-compose.yml`, `vercel.json` | Feito |
| 7 Segurança e LGPD | Documentos e auditoria | `docs/auditoria-direitos/` | Ciclo 1 feito; 7.3 pendente |
| 8 Gestão | Documentação de gestão | `docs/` | Em andamento |

## Controle do escopo

- **Regra do app enxuto:** pedido novo vira item no [backlog](agil/backlog.md) com a pergunta "serve à essência? quanto ocupa na tela?". Só entra no sprint se o responsável decidir.
- Toda mudança de escopo é registrada no [registro de decisões](08-governanca-e-comunicacao.md#registro-de-decisões).
