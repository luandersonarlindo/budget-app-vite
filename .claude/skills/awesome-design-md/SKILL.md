---
name: awesome-design-md
description: Biblioteca de DESIGN.md de marcas reais (VoltAgent/awesome-design-md) para usar como referência visual — cores, tipografia, espaçamento, componentes. Use ao criar ou revisar o DESIGN.md do Budget App, ao pedir "estilo parecido com X" (Revolut, Wise, Mercury, Nubank-like, Stripe, Linear...) ou ao escolher uma direção visual antes de mexer em UX/UI.
---

# Awesome DESIGN.md — referências de design system

As referências ficam em `design-md/<marca>/DESIGN.md` (ao lado deste arquivo), uma pasta por
marca. Cada DESIGN.md tem um front-matter YAML com tokens (`colors`, tipografia, raios,
espaçamento) e um texto explicando o porquê das escolhas.

## Como usar

1. Liste as marcas: `ls .claude/skills/awesome-design-md/design-md/`.
2. Para um app de finanças pessoais e de pequeno negócio, as referências mais próximas são:
   `revolut`, `wise`, `mercury`, `coinbase`, `kraken`, `stripe`, `nerdwallet`, `mastercard`.
   Para app de produtividade limpo: `linear.app`, `notion`, `cal`, `raycast`, `superhuman`.
3. Leia 2–3 referências, nunca copie uma marca inteira: o Budget App não pode imitar a
   identidade de outra empresa (nome, logo, cor-assinatura). Extraia princípios
   (hierarquia, densidade, contraste, ritmo de espaçamento) e adapte.
4. O design system do projeto já existe em `docs/DESIGN.md` e os tokens vivem em
   `src/index.css`. Use as referências para propor mudanças nesses dois arquivos, não para
   criar um DESIGN.md paralelo.
5. Depois de mudar cores, rode `node scripts/contraste.mjs` (regra dos 4,5:1 nos dois temas).

Origem: https://github.com/VoltAgent/awesome-design-md (MIT), commit fixado em
`scripts/instalar-skills-ui.sh`.
