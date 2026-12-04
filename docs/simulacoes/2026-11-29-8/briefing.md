# Briefing da simulação — 2026-12-03 (série 2, simulação 8: perder o celular)

**Versão do app:** produção (`main` `0b6f08e`), no Docker local, branch `simulacoes-usuarios`.

**Fonte, conferida no código:**
- `src/components/AccountPage.jsx`: a ordem dos quadros em "Minha conta";
- `src/components/auth/VaultCard.jsx`, `TrustedPeople.jsx` e `CodeBox.jsx`: a cópia automática, o código de recuperação e a pessoa de confiança;
- `src/utils/sync.js` e `src/utils/vaultCrypto.js`: o formato dos códigos (32 letras e números, em 8 grupos de 4; o de outro aparelho tem 12 e vale 15 minutos) e o destravar;
- `src/components/auth/AuthForms.jsx`: "Esqueci a senha" (link por e-mail);
- `src/components/auth/AccountSections.jsx`: "Aparelhos conectados";
- `src/components/AboutPage.jsx`, `BackupActions.jsx` e `BackupBanner.jsx`: a cópia em arquivo.

**Fatos importantes, conferidos:**
- A cópia automática **vem desligada** e só se liga em "Minha conta".
- A pessoa de confiança **só aparece depois** de ligar a cópia automática.
- **No celular novo, nada avisa** que existe uma cópia para destravar: o aviso só aparece no quadro "Cópia automática na conta", em "Minha conta".
- **Desconectar o celular perdido** em "Aparelhos conectados" fecha a conta nele, mas **não apaga os lançamentos guardados nele**.

**Método:**
- As telas aparecem **uma por vez**. As Telas 1 a 3 são **antes** de perder o celular; as Telas 4 e 5, **depois**.
- **No dia da perda, a persona só tem o que disse que faria nas Telas 1 a 3.** Se não ligou a cópia, não tem cópia; se não guardou o código, não tem o código.
- Cada persona grava a resposta de uma tela antes de abrir a seguinte.

**Todas as personas usam o app há 3 meses**, no celular, e anotaram os gastos (e as vendas, quem tem negócio) nesse tempo.

## Bloco 1 — Problema (Fase 1, sem citar o app)

Perder o celular é comum: roubo no ônibus ou no sinal, queda na água, tela quebrada, celular que não liga mais. Quando acontece:
- a pessoa compra outro ou pega um emprestado;
- precisa lembrar a senha do e-mail, do banco e do WhatsApp;
- descobre o que estava guardado só no aparelho (fotos, conversas, anotações) e o que voltou sozinho;
- muitas vezes o e-mail ou o código de confirmação chegava justamente no celular perdido.

E quem pegou o celular pode ver o que ficou aberto nele.

## Bloco 2 — As telas, uma por vez (Fase 2)

(O texto de cada tela está em `fases/2a-tela1.md` a `fases/2e-tela5.md`.)

## Bloco 3 — Pontos fracos conhecidos (Fase 3)

(Em `fases/3-pontos-fracos.md`.)
