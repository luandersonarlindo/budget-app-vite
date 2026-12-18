# Arbitragem — rodada 6, reforço (UX writer, finanças, idosos, acessibilidade)

Os quatro especialistas que faltaram avaliaram as capturas de `reforco/` (já com as decisões 6.1–6.4 aplicadas). As skills decidem; sem função nova.

## Feito
| Achado (quem) | Mudança |
|---|---|
| "Corrigir meu nome", "Celular de outra pessoa?" e "Cancelar" de apagar parecem texto solto (acessibilidade, idosos, UI) | Passaram a ter contorno, como "Sair da conta" |
| "Destravar" é palavra difícil e o botão apagado não diz o que faz (idosos, UI, acessibilidade) | Botão agora diz "Trazer meus lançamentos" |
| Parágrafo da cópia automática comprido (UX writer, idosos, finanças) | Encurtado: o código, "sem ele ninguém abre a cópia, nem nós", "guarde num papel" |
| Tela do PIN: ajuda em cinza, tom de ameaça (4 de 4) | Texto na cor principal e em tom calmo: "Dá para entrar de novo limpando os dados do site, mas o que não tem cópia em arquivo se perde." |
| Parágrafo de "Proteger meus dados" longo (UX writer, idosos, finanças) | Frase da cópia automática encurtada (o parágrafo todo fica para decisão) |

## Rejeitado
- Trocar "DPO" por "quem cuida dos seus dados": é texto legal do responsável.
- Renomear "Ligar o PIN"/"Pedir um PIN" e "Celular dividido com alguém": sem evidência medida; vai para o teste com pessoas.
- Texto de 12–13 px em apoio: `scripts/contraste.mjs` passa; o tamanho é regra do DESIGN.md, não mexido aqui.

## Para o usuário decidir
1. O banner "Digitar o código" ainda aparece no alto de Sobre e privacidade e das outras telas (3 especialistas pedem tirar também de lá ou rebaixar a link).
2. Reescrever o parágrafo de abertura de "Proteger meus dados" em 2 frases e subir "Você ainda não salvou nenhuma cópia".
3. Subir "Cuidado com golpes" para logo depois de "Proteger meus dados".
4. Nomes: "Salvar cópia de tudo"/"Restaurar cópia" (aparece em vários lugares e na vitrine) × "cópia automática"; e "Celular de outra pessoa?" → "Este celular não é meu".
5. Motivo escrito ao lado do botão apagado ("Digite o código para liberar", "Escreva APAGAR para liberar").
6. Perguntas para pessoas reais: "código de recuperação" e "cópia" são a mesma coisa? O que a pessoa acha que acontece ao tocar em "Sair e apagar os lançamentos deste aparelho"? "limpar os dados do site" existe com esse nome no Android dela?

Verificações: eslint limpo; vitest 200 | 21; detector `[]`; contraste 0; vitrine/login sem diff.
