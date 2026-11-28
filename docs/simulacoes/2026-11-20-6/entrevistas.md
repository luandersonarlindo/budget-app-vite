# Entrevistas — simulação 10 (Conta e sincronização) [especulação]

---

## Gabriel Henrique Tavares de Lima

### Fase 1 — problema

**Como você controla o dinheiro hoje?**
Rapaz, eu tenho minha planilha, com uma aba pra cada mês. Toda sexta eu sento e lanço tudo na mão. Ganho uns 3.050 líquido, sobra uns 600 e eu mando pra reserva no banco digital. Cartão eu pago cheio, dois cartões, sem dívida. Já testei três apps de finanças e larguei os três, porque nenhum exportava direito. Se não exporta, pra mim não serve, aí volto pra minha planilha.

**Já perdeu anotação, foto, conversa ou dado ao trocar ou perder o celular?**
Já. Uma vez restaurei o celular sem backup do app de notas e sumiram seis meses de anotação. Doeu. Desde então eu desconfio de tudo que fica só no aparelho.

**Usa mais de um aparelho?**
Uso um só por vez, mas eu troco muito, compro usado e revendo. Já passei por cinco celulares em quatro anos. Então migração de aparelho é rotina pra mim, tem que ser fácil.

**Já criou conta em app e se arrependeu?**
Criar conta eu crio a rodo, tenho umas 60 contas, quase tudo com login do Google. Arrependimento mesmo é quando não consigo apagar depois. Dar número eu até dou, agora CPF eu penso duas vezes, e só se der pra apagar tudo depois.

**Já caiu em golpe?**
Nunca caí, não. Toda semana eu denuncio link falso de entrega. Mas sou desconfiado mesmo, de governo principalmente, por causa de vazamento. Google e Nubank eu confio, pelo histórico.

### Fase 2 — produto

**Primeira reação:** Opa, sem cadastro, sem CPF, grátis, código aberto no GitHub. Isso já me agrada de cara. Código aberto eu posso até conferir, sou da área. Importar CSV do Nubank e exportar planilha também me chamou atenção, é justamente o que os outros três apps não faziam direito.

**O que eu faria primeiro:** Abria no navegador do A54, criava um orçamento do mês e importava o CSV da fatura do Nubank pra ver se a categorização não vem uma bagunça. Depois testava o "Salvar cópia de tudo" e abria o arquivo pra ver o formato. Se o backup for um JSON legível e a planilha abrir limpa no Sheets, eu continuo. Se vier lixo, eu largo.

**O que não entendi:** Se o backup é só um arquivo, ele é versionado? Se eu mudar de aparelho daqui a uns meses e o app tiver mudado, o arquivo antigo ainda abre? Também não entendi bem o "neste navegador": se eu limpar os dados do Chrome ou usar outro navegador, perde tudo? Isso tem que estar bem claro. A parte de Negócio/fiado não é pra mim, não tenho negócio.

**Dados só no aparelho:** Em termos de privacidade eu gosto, nada vai pra servidor. Mas pra mim, que troco de celular todo ano e já perdi seis meses de nota, é risco real. Dado só no aparelho sem backup automático é exatamente o que me queimou. Então privacidade ok, mas a segurança contra perda fica toda na minha mão.

**Salvaria a cópia?** Salvaria, sim, e jogava no Drive. Mas sou eu que preciso lembrar, e a faixa amarela depois de 7 dias ajuda. Seria melhor ainda se desse pra ter lembrete mais esperto ou salvar em pasta fixa.

### Fase 3 — a versão com conta

**Criaria a conta?** Criava, e no primeiro mês. Pro meu caso, que troco de celular todo ano, sincronizar e não perder nada resolve exatamente a dor que eu já tive. Exportar tudo e apagar a conta eram minhas duas condições, e as duas estão aí. Sem senha pra decorar também ajuda, já tenho 60 contas.

**Celular ou e-mail?** E-mail, o Gmail. Meu número eu mantenho desde 2017 na Claro, então não é problema de perder o chip, mas eu prefiro e-mail porque código por SMS às vezes demora ou não chega, e se eu trocar de chip um dia fica amarrado ao número. Com e-mail eu entro de qualquer lugar. Número eu daria se precisasse, me incomoda menos que CPF.

**Subiria o que já lançou?** Subia. Mas antes eu faria um "Salvar cópia" local, por segurança, pra testar. Se o upload falhar eu não quero ficar sem nada.

**O que me faria criar e o que me faria desistir na hora?** Criar: ser opcional, poder exportar em planilha, botão de apagar a conta, não pedir CPF. Desistir na hora: se pedisse CPF ou endereço, se a exportação fosse pela metade, ou se o botão de apagar não existisse de verdade. Também desistiria se tivesse um jeito de me forçar a ter conta.

**Alguém de casa ou do trabalho?** Ninguém me convenceria nem me impediria, a decisão é minha. Minha mãe e minha irmã nem usam isso. Talvez eu compartilhasse com minha irmã uma vez ou outra pra dividir conta da casa, mas não é o foco.

**Qual garantia pesa mais, e qual falta?** Pesa mais exportar tudo e apagar a conta. O que falta: ser projeto de uma pessoa só e o criador conseguir ver meus lançamentos, sem ninguém conferindo, é um risco. Eu queria criptografia no aparelho, que nem o dono do servidor consiga ler, ou ao menos auditoria. Também queria saber onde o servidor fica. Mas como o código é aberto e eu confio no histórico de quem não vende dado, aceito pelo custo-benefício. Dados de gasto não são CPF nem senha de banco.

CONTA: sim

### Fase 4 — riscos

**Quais pesam?** O 5 (criador vê os dados, sem auditoria) e o 6 (projeto de uma pessoa só) são os que mais pesam. O 1 (vazamento) também, mas eu já aceito que existe risco em tudo, até o Nubank. O 3 eu resolvo cadastrando o Gmail. O 2 (golpe) pra mim é baixo, denuncio link falso toda semana, sei me cuidar, mas pra minha mãe e minha irmã seria perigoso. O 4 e o 8 me incomodam pouco, desde que eu exporte tudo.

**Algum muda minha ideia?** Não desistiria da conta, porque os dados de gasto são de baixo risco pra mim e eu mantenho exportação regular em CSV como seguro. Só ficaria mais cauteloso: continuo mantendo minha planilha em paralelo no começo.

**O que precisaria existir pra confiar mais?** Código aberto auditado, que eu mesmo posso olhar. Se tivesse criptografia de ponta a ponta, melhor ainda. Aplicativo na loja ajuda pouco pra mim. Alguém conhecido da área usando e falando bem pesa. Empresa por trás, com CNPJ, ajudaria os outros, não a mim.

**Recomendaria?** Pra colega de TI, sim, com a ressalva do risco. Pra mãe e irmã, talvez, só se eu estivesse junto no começo, por causa do golpe do código.

**Nota 0 a 10 de chance de usar em 3 meses:** 7. O que derruba é a minha planilha ser confortável e eu já ter abandonado três apps antes. Se a importação do CSV do Nubank funcionar bem, sobe pra 8.

---

## Josefa Maria da Conceição Alves

### Fase 1 — problema

Rapaz, eu controlo o dinheiro de cabeça e naquele caderno espiral que fica na gaveta. Já tentei no bloco de notas do celular, mas esqueço de abrir. Eu ganho R$ 1.720 mais uns 200 da pensão, quando o ex lembra, e devo uns R$ 7.800: cartão da loja, a financeira e o cartão do banco no rotativo. Então eu sei mais ou menos o que vence, mas toda hora esqueço uma e pago juros. No dia 20 já num sei pra onde foi o salário.

Perdi sim, e dói até hoje. Perdi o celular no ônibus e se foram todas as fotos dos meus meninos pequenos e as conversas do WhatsApp com minha mãe, que já faleceu. Eu choro quando lembro. Aí troquei de número, foi a terceira vez em cinco anos.

Só tenho um aparelho, um Moto E20 que vive com memória cheia. Vivo apagando foto dos meninos pra instalar app que preciso. O celular do meu filho é outro, separado, não mexo nele.

Conta em app eu já criei e me arrependi, sim, porque depois não lembro a senha. Tenho um Gmail que o celular criou, mas não sei a senha, só entro porque o aparelho já está logado. Se esse celular some, eu perco o e-mail também.

Golpe: quase caí no do falso consignado por mensagem. Desconfiei quando pediram depósito antecipado, aí larguei. Não perdi dinheiro, graças a Deus.

### Fase 2 — produto

Primeira reação: gostei de não pedir cadastro nem senha, né? Isso pra mim é o melhor. Grátis, sem propaganda, não oferece empréstimo, que é o que me quase enganou. Mas "feito por Luanderson, projeto pessoal" eu fico meio assim, não é banco nem igreja, num conheço o rapaz. Só que como não pede CPF nem nada, o que ele ia fazer comigo?

O que eu faria primeiro: abria e lançava minhas contas fixas, aluguel, luz, a parcela da loja, a financeira, o cartão. Aquele painel de "contas a pagar" com vencida em vermelho é o que eu preciso, pra não pagar juros por esquecimento. O lançamento de falar no microfone eu ia gostar, porque digitar é ruim. E o botão de letra grande, que minha vista já cansa.

O que não entendi: "navegador", "arquivo CSV", "exportar extrato", isso eu não sei fazer. "Backup", "restaurar cópia" também fica confuso. O Negócio eu nem uso, não é pra mim.

Dados só no aparelho: aí me assusta. Meu celular tem 2 GB livres e já perdi um no ônibus. Se o celular some ou eu limpo o navegador pra liberar memória, vai tudo embora de novo. É o mesmo medo de perder tudo. Por outro lado, ninguém vê meus dados, isso é bom.

A cópia: salvaria sim, se for mandar pro meu WhatsApp, que eu sei fazer. Mas já vi que arquivo no WhatsApp também some quando troco de número ou o celular some. Eu ia salvar a primeira vez, mas ia esquecer de repetir. A faixa amarela avisando ajuda bastante. Só que ocupa memória e eu apago coisa.

### Fase 3 — a versão com conta

Sem senha, só código no SMS? Aí sim, isso é o que eu queria. Meu medo todo é esquecer senha e perder tudo de novo. E guardar na nuvem resolve o que mais me dói, que é celular sumir e levar tudo.

Criaria com o celular, porque o Gmail eu nem sei a senha. Mas tenho um receio grande: eu já troquei de número três vezes. Se eu perder o chip e o número mudar, como é que eu entro? Isso tem que ter explicação clara, tipo ligar pra alguém ou botar um segundo contato. Se não tiver, a conta não adianta pra mim.

Subiria o que já lancei, sim. Se é pra proteger, então tudo.

O que me faria criar: não ter senha, ser grátis, não pedir CPF nem banco, e meus dados não sumirem se o celular sumir. O que me faria desistir na hora: pedir CPF, ou aparecer mensagem pedindo dinheiro ou depósito. Qualquer coisa de "pague pra liberar" eu saio correndo, por causa daquele golpe do consignado.

O rapaz poder ver meus lançamentos me incomoda um pouco, mas são só minhas contas de casa, o que eu devo. Não tem senha de banco nem CPF. Num é segredo de Estado. Se fosse número de cartão eu não botava.

Em casa ninguém ia me impedir. Meu filho mais velho, de 14, ia achar bom, ele entende de celular, e ia me ajudar a configurar. Ninguém ia me convencer nem atrapalhar. Na igreja, se uma irmã dissesse que usa, eu confiaria mais.

A garantia que mais pesa é poder exportar e apagar tudo, e o aviso de 60 dias se o projeto parar. A que falta é alguém além dele conferindo, e como recuperar se eu perder o número. Sendo uma pessoa só, sem empresa, eu fico meio com o pé atrás, mas o que importa pra mim é não perder as coisas.

CONTA: sim

### Fase 4 — riscos

O que mais pesa pra mim é o número 3, perder o número do celular, porque eu já passei por isso três vezes. Por isso eu ia cadastrar o e-mail também, mas aí volta o problema do Gmail que eu não lembro a senha. Teria que ter um jeito simples de recuperar, sem eu depender de lembrar de nada.

O 2, golpe, também pesa, porque quase caí em um. Se vier mensagem dizendo "seu código é tal, clique aqui", eu desconfio, e já aprendi que quem pede dinheiro ou código antes é golpista. Preciso que o site avise bem claro, com letra grande, que nunca vai pedir isso.

O vazamento (1) me preocupa menos, porque não tem CPF nem banco, só o que eu devo. Ia ficar chateada, mas não me quebra. O 4, internet, eu uso plano pré-pago e às vezes acaba, mas dá pra aguentar. O 5 e o 6 já sabia, ele é uma pessoa só, e eu não esperava empresa grande. O 7 não uso, não divido com ninguém. O 8, limite, se for grátis pra o que eu uso, tudo bem.

Isso não me faz desistir da conta, não. Continua valendo a conta, porque perder tudo de novo é pior do que esses riscos.

O que ajudaria a confiar mais: alguém conhecido da igreja ou da escola usando, aplicativo na loja do celular (aí eu vejo que é de verdade), ou meu banco indicando. Código aberto auditado eu nem sei o que é, não adianta pra mim.

Recomendaria sim pra uma colega da cozinha, mas só depois de ver que funciona uns meses e que ela não perdeu nada.

Nota de chance de estar usando em 3 meses: 7. O que me derruba é a memória do celular, a vista cansada e eu esquecer de lançar, mas o aviso de conta vencida me prende.

---

## Cleiton Rodrigues dos Santos

### Fase 1 — problema

**Como controlo o dinheiro hoje?** Rapaz, é na raça. Eu olho o resumo semanal dos apps de corrida, que mostra o que entrou, e tenho uma folha dobrada no porta-luvas onde eu rabisco combustível, lavagem, essas coisas. O aluguel do carro é R$ 1.300 por semana, então a conta que importa é essa: tirou o aluguel, o combustível e a lavagem, sobra uns R$ 2.400 no mês de uns R$ 5.500 brutos. Só que semana boa e semana ruim é muito diferente, aí não dá pra planejar direito. Cartão eu devo uns R$ 3.500. Minha esposa faz unha em casa e ajuda, mas a gente mistura tudo.

**Já perdi dado trocando ou perdendo o celular?** Já, e doeu. O celular travou no meio do turno, eu formatei sem pensar e sumiram dois meses de quilometragem e gasto que eu ia usar no imposto. Dois meses! Fiquei com raiva de mim. Número também: já troquei de chip duas vezes e numa delas perdi o contato de cliente fixo, que é dinheiro certo.

**Uso mais de um aparelho?** Uso. O Galaxy A23 é o principal, fica no suporte carregando o dia todo. Tem um Redmi velho que eu deixo só pro outro app de corrida.

**Já criei conta em app e me arrependi?** Já, várias. Todo mundo pede teu número, teu e-mail, e depois vem propaganda e ligação. Dar número, o povo já deu o meu tanta vez. Meu e-mail é um Outlook antigo, e a senha é a mesma de tudo, vou mentir? É mais fácil de lembrar.

**Já caí em golpe?** Clonaram meu WhatsApp. Passageiro quase recebeu pedido de Pix em meu nome. Recuperei em um dia, mas foi susto grande, porque eu vivo de passageiro. Banco digital e app de corrida eu confio, porque é por ali que o dinheiro entra. Agora app novo de gente que eu não conheço, eu fico com um pé atrás.

### Fase 2 — produto

**Primeira reação:** Gostei de não pedir nada. Sem cadastro, sem CPF, sem número, sem e-mail. Pra mim isso já pesa muito, porque já deram meu número tanta vez. O "lançamento rápido" também, escrever "gasolina 120" e Enter, isso eu faço parado no sinal. Se tivesse que preencher formulário grande no meio da corrida, eu largava na hora, celular é meu ganha-pão.

**O que eu faria primeiro:** Criaria o orçamento da semana, ou do mês, e já lançaria o aluguel do carro como conta fixa, que repete. Depois o combustível e a lavagem no rápido. Se der pra falar no microfone com o carro parado, melhor ainda. Os R$ 3.500 do cartão eu botaria como conta pendente pra não esquecer.

**O que não entendi:** Essa coisa de categoria 50/20/30 não casa com minha vida, minha renda muda toda semana. Também não ficou claro se tem como ver por semana, porque meu aluguel é semanal, não mensal. E o que é "CSV", isso eu não sei, deixaria de lado. A parte de Negócio eu acho que não é pra mim, a não ser que minha esposa use pras unhas, aí o fiado dela ia servir.

**Dados só no aparelho:** Olha, por um lado é bom, ninguém tem meu dado, não vaza, não vem ligação. Por outro lado, eu já perdi dois meses de registro porque formatei o celular. Então "só neste aparelho" me deixa com o pé atrás, é justamente o que me queimou. E eu uso dois celulares, o Redmi velho e o Galaxy, os dados não iam se encontrar. Se o celular travar de novo, vai tudo embora.

**Salvaria a cópia?** Salvava sim, se for um toque só e mandar pro meu WhatsApp, que eu uso todo dia. Aí fica lá na conversa. A faixa amarela de lembrar a cada 7 dias ajuda, porque eu esqueço. Mas se tiver que lembrar sozinho, eu esqueço, e aí perco de novo.

### Fase 3 — a versão com conta

**Criaria a conta?** Criava, no primeiro mês. Meu problema de verdade é perder dado, já perdi dois meses de registro que eu precisava pro imposto. Se eu trocar de celular ou o Galaxy travar de novo e estiver tudo lá quando eu entrar, isso vale mais que o medo. E eu uso dois aparelhos, então ia juntar tudo.

**Celular ou e-mail?** E-mail. Número eu já troquei de chip duas vezes, e uma vez perdi contato por causa disso. Se eu trocar de número de novo e o acesso estiver preso nele, estou lascado. Além disso, já deram meu número tanta vez, e o meu WhatsApp já foi clonado, então código por SMS me deixa mais desconfiado. O e-mail é o Outlook velho que eu tenho há anos, esse não troco.

**Subiria o que já lançou?** Subia sim, é pra isso que eu faço a conta. Não tenho muita coisa lançada, mas o que tiver eu quero salvo.

**O que me faria criar:** não ter senha pra decorar, só um código. Não pedir CPF nem dado de banco. Ser grátis e sem propaganda. Ficar rápido, sem enrolar, porque se me fizer perder tempo de corrida eu largo.

**O que me faria desistir na hora:** se o código demorar a chegar, ou cair na caixa de spam e eu ficar procurando. Se pedisse mais dado do que falou. Se começasse a mandar propaganda ou ligação.

**Alguém de casa ou do trabalho?** Minha esposa ia me convencer, principalmente se for pra ela lançar as unhas e o fiado dela também. Compartilhar com ela pelo WhatsApp me interessa. Ninguém me impediria, motorista não tem chefe pra opinar nisso.

**Qual garantia pesa mais, e qual falta:** O que pesa é "trocar de celular não apaga nada" e poder exportar tudo e apagar a conta, porque aí eu não fico preso. Falta eu confiar de verdade: é uma pessoa só, sem empresa, e ele consegue ver meus lançamentos. Meus números não são segredo de Estado, é quilometragem e gasto de carro, então isso me incomoda pouco. Se fosse dado de banco eu pensava mais. Faltava também uma garantia de que o código chega rápido e de que ninguém entra na minha conta só sabendo meu e-mail, porque minha senha do Outlook é fraca, a mesma de tudo.

CONTA: sim

### Fase 4 — riscos

**Quais pesam:** O golpe pesa mais, porque já passei por isso. Mensagem falsa de "seu código é..." eu já conheço, mas o povo cai, minha esposa mesmo cairia. O número 3 eu já resolvi usando e-mail. Internet precisa, tudo bem, eu vivo com o celular conectado. Vazamento me incomoda pouco, porque o que eu lanço é gasto de carro e aluguel, mas o nome de cliente de fiado, aí é dos outros, esse eu ia pensar. O projeto parar eu entendo, é uma pessoa só; com o aviso de 60 dias dá tempo de exportar. Limite no futuro, se for grátis e depois cobrar, eu ia ver na hora.

**Mudaria de ideia sobre a conta?** Não. Perder dado de novo me dói mais que qualquer um desses riscos. Eu só ia ficar mais esperto: não mando código pra ninguém e vou trocar a senha do Outlook, que é a mesma de tudo, isso é um problema meu.

**O que ajudaria a confiar mais:** Alguém conhecido usando, motorista colega que já use e fale que presta. App na loja também ajuda, porque parece mais sério e fica no ícone, rápido pra abrir sem digitar endereço. Código aberto auditado eu não entendo, mas se alguém de confiança disser que olhou, vale. Empresa por trás é bom, mas não é obrigatório.

**Recomendaria?** Talvez. Pra colega motorista que perde dado igual eu, sim, mas só depois de eu usar umas semanas e ver que não me faz perder tempo nem manda propaganda. Se não, não indico pra ninguém.

**Nota de 0 a 10 de chance de ainda usar em 3 meses:** 6. Depende de ser rápido no celular, de a semana de aluguel caber no jeito do app e de eu não esquecer de lançar nos dias corridos. O que me prende é a segurança de que o dado não some.

---

## Rosângela Pereira Barbosa

### Fase 1 — problema

**Como você controla o dinheiro hoje?**
Rapaz, é no caderno, o de capa dura. Tenho uma coluna por conta, quando pago eu risco. Os comprovantes eu guardo numa pasta de plástico, tudo em ordem. Meu salário é R$ 2.900 certinho, com plantão, aí eu sei o que entra e o que sai. Ainda tem a geladeira, R$ 1.100 no carnê, que eu vou riscando todo mês. Não preciso de olhar saldo e torcer não, eu sei onde tá cada centavo.

**Já perdeu anotação, foto, conversa ou dado ao trocar ou perder o celular?**
Nunca perdi nada importante, graças a Deus. E o caderno tá aqui em casa, ninguém hackeia caderno, né?

**Usa mais de um aparelho?**
Só o meu Samsung A14. Tem um tablet velho da minha filha em casa, mas eu quase não mexo nele.

**Já criou conta em app e se arrependeu?**
Tenho uns 15 apps, quase nenhum eu entro com o Google, faço cadastro separado ou nem faço. Arrependimento de verdade assim, não. Mas eu só entrego meu número se souber quem é o dono, o endereço, o telefone. Sem isso, nem pensar.

**Já caiu em golpe?**
Já, em 2024. Mandaram mensagem como se fosse minha filha, número novo, dizendo que tinha trocado de celular e precisava pagar um boleto. Eu mandei R$ 1.850 antes de ligar pra ela. O banco devolveu só uma parte, depois de uns meses. Foi uma dor, viu. Desde então eu desconfio de tudo, zerei o limite de Pix da noite e confiro o nome do beneficiário duas vezes.

### Fase 2 — produto

**Primeira reação:**
Olha, gostei de uma coisa: não pede número, nem CPF, nem senha, nem cadastro. Isso já me deixa menos com o pé atrás. E diz quem fez, Luanderson Arlindo, projeto de estudo, sem propaganda, sem empréstimo. Mas eu sou assim, o nome tá escrito, e daí? Qualquer um escreve um nome. Só acredito de verdade se eu conseguir conferir. Tem e-mail de contato, tem GitHub... GitHub eu não sei o que é, minha filha que entende. Mas "gratuito, sem propaganda" é o que todo golpe diz também, né? Vou olhar com calma.

**O que faria primeiro:**
Entrava só pra olhar, sem botar nada de verdade. Ia na parte "Sobre e privacidade" ler tudo, depois ia pedir pra minha filha olhar o tal GitHub. Aí, se tudo tivesse certo, eu criava um orçamento do mês e botava só a geladeira e a conta de luz, de teste, pra ver se funciona. Meu salário e os dados de verdade eu só botava depois. O "Contas a pagar" com as vencidas em vermelho eu achei bom, o caderno não me avisa de vencimento não.

**O que não entendeu:**
"Código aberto", "GitHub", "CSV", "navegador"... eu uso o Chrome, mas não sei o que é "neste navegador". Se eu limpar o histórico perde tudo? Isso ninguém explica direito. E "DASN-SIMEI" nem é comigo, não tenho negócio.

**Dados só no aparelho:**
Isso eu gosto, e muito. Se não vai pra servidor, ninguém pode me ligar nem vender meu dado. É o que eu queria: "só entrego se eu puder sumir com tudo depois". Aqui eu sumo com tudo, é só apagar. Mas fico com medo do contrário: e se o celular quebrar ou eu limpar o navegador sem querer? O caderno não quebra.

**Salvaria a cópia?**
Salvaria sim, mas num lugar que eu controlo. Não mandava pro WhatsApp, que meu WhatsApp já foi alvo de golpe, nem pro Drive, que eu teria que confiar no Google. Se desse pra salvar num pendrive ou só no celular mesmo, tudo bem. Achei bom a faixa amarela me lembrar a cada 7 dias, desde que não encha o saco.

### Fase 3 — a versão com conta

**Você criaria a conta?**
Não. No primeiro mês, de jeito nenhum. Meu número de celular eu tenho há dez anos e não troco por nada, é a chave de tudo, do banco, do WhatsApp. Entregar ele pra um site de uma pessoa só, sem empresa, sem CNPJ, sem endereço? Foi exatamente assim que eu perdi R$ 1.850. E ainda dizem que o criador "tecnicamente consegue ver" meus lançamentos e promete não olhar. Promessa escrita eu já recebi, e o banco não me devolveu tudo.

**Celular ou e-mail?**
Se um dia eu criasse, seria e-mail, o meu Gmail, porque dá pra largar sem mexer no chip. Mas hoje, nem esse.

**Subiria o que já lançou?**
Não. Sem conta, dado só no aparelho. Se eu botar no servidor de um desconhecido, aí já não sou eu que mando.

**O que faria criar e o que faria desistir?**
Criar: uma empresa de verdade, com CNPJ, endereço, telefone que atende, e alguém de fora conferindo, tipo auditoria. Desistir na hora: pedir o número do celular e dizer que o dono consegue ver tudo.

**Alguém convenceria ou impediria?**
Minha filha me impediria, e com razão, foi ela que reforçou a verificação em duas etapas. Se ela olhasse o código e dissesse que presta, aí eu ouvia. No trabalho ninguém tem nada com isso.

**Qual garantia pesa mais, e qual falta?**
Pesa mais o "apagar a conta e some tudo", porque é o que eu quero: poder sumir com tudo. Falta alguém de fora conferindo e uma empresa de verdade. "Só eu prometo" não me serve. Também não preciso de compartilhar nada, já tenho minha filha pra isso por telefone.

CONTA: não

### Fase 4 — riscos

**Quais pesam?**
O 2, o golpe, pesa demais, porque é o meu caso: mensagem falsa pedindo código eu já vi, e eu já caí numa parecida. O 5 também, o dono vê tudo e ninguém confere. O 1, vazamento, pesa, mas eu sei que banco grande também vaza. O 3 me assusta menos porque meu chip é o mesmo há dez anos. O 6, projeto de uma pessoa só, me preocupa: se ele adoecer, o que acontece com meus dados? O 7 e o 8 não me incomodam, não vou compartilhar.

**Mudaria de ideia sobre a conta?**
Esses riscos só confirmam o que eu pensei. Não me fizeram nem chegar perto. Quem me deixou de fora da conta foi o número do celular e o "dono vê tudo". Estes riscos só reforçam.

**O que precisaria existir para confiar mais?**
Código aberto auditado, por alguém de fora, e eu entenderia se minha filha explicasse. Alguém conhecido usando há tempo. Uma empresa com CNPJ e telefone que atende. Aplicativo na loja eu confio menos do que parece, mas já ajuda. Contador ou banco indicando pesa bastante, só que o banco eu nem sei mais.

**Recomendaria a versão com conta?**
Não pra quem eu conheço. A versão de hoje, sem conta, com dado no aparelho, eu até comentava com uma colega do plantão, mas dizendo pra guardar a cópia num lugar seguro. A com conta, só se um dia tiver empresa e auditoria.

**Nota de 0 a 10 de chance de estar usando em 3 meses:**
4. Se eu usar, vai ser a versão sem conta, como complemento ao caderno, não no lugar dele.

---

## Maria das Dores Ferreira

### Fase 1 — problema

**Como você controla o dinheiro hoje?**
Rapaz, eu uso envelope. Tenho um envelope pra cada conta dentro do guarda-roupa: luz, água, comida, essas coisa. Quando chega a pensão eu tiro e boto cada quinhão no seu envelope. O que eu ganho de diarista eu boto junto. Recibo eu guardo numa caixa de sapato. Só devo um fiado na mercearia, cento e quarenta reais, e isso eu tenho de cabeça. Eu leio com dificuldade, mas conta de dinheiro eu faço de cabeça, ninguém me engana não.

**Já perdeu anotação, foto, conversa ou dado ao trocar ou perder o celular?**
Já. Quando o chip bloqueou, meu filho foi na loja e resolveu, mas trocou o número. Eu perdi o contato de uma freguesa e nunca mais achei. Ela tinha meu número velho e eu o dela sumiu. Fiquei sem o serviço dela um tempo.

**Usa mais de um aparelho?**
Não, só esse celular, o Positivo. Pra quê dois?

**Já criou conta em app e se arrependeu?**
Eu mesma não crio nada não. Quem mexe é Anderson, meu filho mais novo. Ele botou o app do banco e o Facebook. Tenho dois app: o banco e o zap. O cadastro do banco e do auxílio foi com o e-mail dele, eu nem sei a senha nem como abre aquilo. Eu não tenho e-mail.

**Já caiu em golpe?**
Caí não, mas quase. Ligaram dizendo que era do INSS e que minha pensão ia ser cortada. Eu fiquei com o coração na boca. A vizinha viu e disse "Dores, isso é golpe, desliga!". Ainda bem. Desde então, meu número eu só dou pro banco e pro posto de saúde, pra mais ninguém.

### Fase 2 — produto

**Primeira reação:** Olhe, isso aí eu não entendo não, é coisa de meu filho. Mas "não pede cadastro, não pede CPF, é de graça" eu achei bom, porque eu não dou meus dados pra ninguém. Letra grande também ajuda, que minha vista cansa. Mas site, pra mim, é coisa de computador. Eu uso o zap.

**O que faria primeiro:** Eu não fazia nada sozinha. Chamava Anderson pra abrir e ver se presta. Se ele dissesse que presta, aí eu ia no negócio da diária, porque anotar quem me deve e cobrar pelo zap eu gostei, a freguesa que atrasa. Mas meu fiado é só o da mercearia, que eu é que devo.

**O que não entendeu:** Muita coisa. Orçamento, categoria, "Reserva 20%", CSV, extrato, navegador, GitHub, backup... Não sei o que é nada disso. "Salvar cópia" eu não sei pra onde vai. E esse negócio de MEI não é comigo, eu sou diarista.

**Dados só no aparelho:** Pra mim é bom, ninguém tem o meu dado. Mas e se o celular quebrar ou o chip bloquear de novo? Eu já perdi contato. Aí perde tudo? Isso me preocupa. Dos envelopes ninguém leva, a não ser que roubem a casa.

**Salvaria a cópia?** Sozinha não. Se a faixa amarela aparecesse eu ia ficar com medo e chamar Anderson. Mandar pro meu zap eu até entendo, que é meu. Mas Drive eu nem sei o que é. Com Anderson do lado, salvava.

### Fase 3 — a versão com conta

**Criaria a conta?** Não, meu filho. Eu só dou meu número pro banco e pro posto de saúde. E esse negócio de "código por SMS" é justo o que os golpista pedem! A vizinha já me avisou: nunca passe código que chega no celular. Ia achar que é golpe. E um homem só, sem empresa, sem CNPJ, e ele "consegue ver" o que eu lanço... não dou meu número pra isso não.

**Celular ou e-mail?** E-mail eu não tenho. Celular eu teria, mas não dou. Se Anderson criasse com o e-mail dele, aí já não seria meu, ficava preso nele.

**Subiria o que já lançou?** Eu nem lanço nada, meu controle é o envelope. Mas se lançasse, não subia.

**O que me faria criar e o que me faria desistir na hora?** Só se Anderson dissesse "mãe, pode, eu olhei, presta" e fizesse tudo por mim. Desisto na hora que pede o número e manda código.

**Alguém de casa convenceria ou impediria?** Anderson é quem decide. Se ele disser que presta, eu deixo. Se ele desconfiar, nem chego a ver. Vizinha ia dizer que é golpe, com certeza.

**Qual garantia pesa mais, e qual falta?** Pesa "não vende os dados, não tem propaganda" e o "apagar tudo". Falta alguém de confiança, tipo meu banco ou alguém que meu filho conheça, no lugar de um homem só que eu nunca vi. Perder o aparelho sem perder nada é bom, mas não compensa dar o número.

CONTA: não

### Fase 4 — riscos

**Quais pesam?** O do golpe pesa demais, o número 2. Foi exatamente assim que quase me pegaram. Pesa também perder o chip, que já aconteceu comigo: aí eu perdia o acesso, e e-mail eu não tenho pra cadastrar. E o de um homem só que pode desistir. Vazamento me assusta, mas já vazou até banco, então.

**Muda de ideia sobre a conta?** Não, só confirma. Os riscos me deixam mais longe ainda. Eu não ia criar de jeito nenhum.

**O que precisaria existir pra eu confiar?** Meu banco do bairro indicar, ou Anderson e gente conhecida já usando e dizendo que presta. Empresa conhecida, aplicativo na loja do celular. "Código aberto auditado" eu nem sei o que é, não me diz nada. Contador não tenho.

**Recomendaria a versão com conta?** Pra ninguém, não. Se Anderson me dissesse que é bom, eu falava pra uma freguesa, mas a conta eu não recomendava, por causa do código por SMS.

**Nota de 0 a 10 de estar usando daqui a 3 meses:** Dois. Se Anderson botasse e me ensinasse, sem conta, pode ser que eu usasse a parte de cobrar freguesa. Mas sozinha, eu volto pro envelope.

---

## Antônia Lúcia Gomes de Albuquerque

### Fase 1 — problema

Eu controlo no caderno, meu filho. Letra grande, que eu enxergo pouco, tenho glaucoma e uso a lupa. Anoto o que entrou da aposentadoria, R$ 2.360, e o que saiu. O plano de saúde leva R$ 640 e isso aperta. Tem também o consignado, R$ 1.900 ainda andando, que eu peguei por insistência de um gerente, e hoje eu me arrependo. Aos domingos a minha filha senta comigo e confere o caderno. Ela é quem eu confio.

Perder, eu já perdi, e doeu. As fotos do meu marido, que Deus o tenha. O neto, Davi, trocou meu celular e esqueceram de salvar. Foi tudo embora. Aquilo eu não recupero mais. Por isso eu desconfio de celular pra guardar coisa importante, o caderno ninguém troca de aparelho.

Só uso um aparelho, um iPhone SE usado que o Davi arrumou. Só uso pra ligar, WhatsApp e foto. Poucos aplicativos. Eu não entendo esse negócio de login do Google. O e-mail Gmail foi o Davi que criou, a senha eu guardo numa agenda, mas já errei tanta vez que travou a conta.

Conta em aplicativo? Quem cria é o Davi, eu nem sei direito o que ele botou. Me arrependo de tudo que me pedem número e dado. Meu número é de 15 anos, Vivo pós-pago, eu só dou se for gente conhecida e que me responda por telefone fixo.

Golpe, caí, sim. Um homem ligou sabendo meu nome e meu CPF, disse que era do banco e pediu pra "confirmar" o código que chegou por SMS. Eu confirmei. Saíram R$ 2.700 por Pix, recuperei metade. Foi caro demais. Hoje, se aparece código no meu celular e alguém pede, eu desligo. Só confio na filha, no neto e na agência do banco, de pessoa, de frente. Ligação, não.

### Fase 2 — produto

Primeira reação: é site, não baixa nada, não pede CPF nem senha. Isso me agrada, que eu já dei CPF demais. Mas "feito por Luanderson Arlindo, projeto pessoal"? Quem é esse rapaz? Eu não conheço. Gostei do botão de letra grande, isso pesa pra mim. O resto é muita coisa, "Orçamentos, Negócio", Negócio eu não tenho, sou aposentada.

O que eu faria primeiro: nada sozinha. Passava pro Davi ver, e a minha filha no domingo. Se eu fosse mexer, apertava a letra grande e lançava "farmácia 48" no lançamento rápido. Esse eu entendo, é igual o caderno.

O que não entendi: "navegador", "CSV", "extrato exportado", "GitHub", "código aberto". Pra mim é grego. Também não entendi onde fica o tal "neste aparelho". Fica no celular? E se o celular se perder?

Dados só no aparelho: de um lado eu gosto, ninguém manda pra lugar nenhum, ninguém liga me pedindo código. Do outro lado, eu já perdi foto do meu marido quando trocaram o celular. Então esse "só neste aparelho" me assusta. Se o Davi trocar o celular de novo e esquecer, perde tudo.

Salvaria a cópia? Eu não sozinha. Se a faixa amarela aparecer, eu ia achar que é golpe de aviso. Se o Davi ou a minha filha fizer e mandar pro WhatsApp delas, aí sim. Mandar o arquivo pro meu próprio WhatsApp eu até faria, se me mostrassem uma vez.

### Fase 3 — a versão com conta

Criar a conta? Não, meu filho. Você leu o que disse? "Digita o número e recebe um código de 6 números por SMS." Foi exatamente assim que me roubaram R$ 2.700. Código no meu celular que alguém pede, eu desligo. Eu sei que aqui é diferente, que o código é pra eu mesma digitar no site, mas a minha cabeça já aprendeu: código por SMS é perigo. Mesmo que fosse verdade, eu ia ficar com medo de errar e entregar o código pra quem ligasse na hora.

Com e-mail? Pior. O Gmail eu já travei de tanto errar senha, nem sei entrar. Dependeria do Davi.

Subir o que já lancei? Não, o caderno é meu e fica comigo.

O que me faria criar: se a minha filha estivesse do meu lado, criasse no celular dela ou no meu com ela vendo, e eu não precisasse digitar nem receber código nenhum. Mas aí já não é eu criando. O que me faz desistir na hora: a palavra "código" e "SMS", só isso. Ainda tem o fato de que quem administra é uma pessoa só, que eu não conheço, e ele mesmo diz que consegue ver meus lançamentos. Promete não olhar. Promessa de gente que eu não conheço, eu já paguei caro.

Quem me convenceria: a filha e o neto. Quem impediria: eles mesmos, se vissem isso de código por SMS, e eu também.

Garantia que mais pesa: poder apagar tudo e exportar. Gostei. Falta uma pessoa de verdade, com endereço, que eu possa procurar de frente, tipo agência de banco. E um jeito de entrar sem código e sem senha, com a filha.

Eu perder as coisas ainda me preocupa, a conta resolveria isso, eu reconheço. Mas a minha solução é a filha salvar a cópia no WhatsApp dela.

CONTA: não

### Fase 4 — riscos

Pesam o 2 e o 3. O golpe: mensagem falsa "seu código é..., clique aqui", é isso que me pegou. Se o site mandar esse tipo de coisa, eu nunca vou saber o que é verdadeiro e o que é falso. O 3 também, que eu já tive problema com número e e-mail, e o e-mail meu já travou. O 1 e o 5 me assustam, porque dívida e consignado é coisa minha, eu não quero ninguém lendo. O 6 também, projeto de um rapaz só, e se ele desistir?

Mudar de ideia sobre a conta: não, só reforçou. Já estava com medo, ficou com mais.

O que faria eu confiar: alguém conhecido usando, principalmente a minha filha. Banco ou a agência do banco indicando, de frente. Um aplicativo na loja, de empresa, com endereço. Código aberto auditado, isso não significa nada pra mim, eu nem saberia olhar.

Recomendar a versão com conta? Não. Pro site de agora, sem conta, com letra grande, eu até falava pra uma amiga, desde que alguém da família ajude a salvar a cópia. Mas com conta e código, não.

Daqui a 3 meses, usando o site? Nota 4. Só se a filha botar no meu celular e eu usar o lançamento rápido. Sozinha, o caderno ganha.

---

## Rafael Santana Nogueira

### Fase 1 — problema

Rapaz, hoje eu e Camila a gente divide tudo numa planilha compartilhada do Google, e o WhatsApp a gente fixa a lista do mês. Só que é uma briga danada, porque cada um mexe num horário e já apagou linha do outro. Eu abro e o número é um, ela abre e é outro. O que eu preciso é que nós dois vejamos o mesmo número ao mesmo tempo, sem um sobrescrever o outro. Somando, entra uns 5.900 fora o meu bico, e ainda tem a moto, 12 mil de financiamento, e 2.400 do cartão, que a gente tá renegociando. Então controlar é essencial.

Perder dado? Já. O celular de Camila caiu na água e foi embora planilha de aula e dois anos de foto. Foi dolorido. O celular dela é um A13 com 4 giga, vive cheio, então ela nem tem espaço pra fazer backup direito. O meu é um Redmi Note 12 com 30 giga livre, esse tá tranquilo.

Uso mais de um aparelho sim: celular e o notebook. Camila só o dela, mas às vezes pega o meu ou o notebook. A gente já trocou de número uma vez cada, chip pré-pago, o meu Tim e o dela Claro. Então eu não amarro nada importante a número de chip, que muda.

Conta em app e arrependimento? Tenho uns 40 apps entre os dois, e quando dá é login do Google. Tenho Gmail e Outlook e uso gerenciador de senha, então crio conta sem dor de cabeça. Camila é mais enrolada, usa um e-mail só da escola e esquece a senha. Me arrependo de app que pede número de telefone logo de cara pra nada. Se for um número só pra código, de boa, mas dar meu número real pra virar spam, não.

Golpe: quase. Veio um link falso de cashback, eu cliquei, mas na hora que pediu senha eu desconfiei e fechei. Não perdi nada. Desde então fico de olho. Confio em banco e no Google, mas quero saber quem vê meus dados.

### Fase 2 — produto

Primeira reação: gostei de não pedir cadastro nem CPF, e o código aberto no GitHub me agrada, dá pra conferir quem vê o quê. Texto direto, sem propaganda. Mas já vi o problema na hora: o dado fica só no navegador, neste aparelho. E o meu problema não é eu sozinho, é eu e Camila vendo o mesmo número ao mesmo tempo. Isso aí não resolve.

O que eu faria primeiro: abria no notebook, criava o orçamento "Nov-2026" com 5.900, botava aluguel e a parcela da moto como conta fixa, e testava importar o CSV do Nubank pra ver se bate. Ia achar bom o painel de contas a pagar, mostra o que falta e o que vence em 7 dias. Isso eu usaria.

O que não entendi: se eu lanço no meu celular e Camila lança no dela, como junta? Pelo que entendi só com exportar e importar arquivo, e aí é na mão, e importar pula o que já existe, mas e se eu editar um valor? Não ficou claro se atualiza ou fica duplicado. Também não entendi se o dado do notebook e o do celular são separados, imagino que sim, cada navegador com o seu.

Dados só no aparelho: pra privacidade eu acho ótimo, é o que eu queria saber de "quem vê": ninguém. Mas pra mim é risco. Camila já perdeu dois anos de foto com celular na água, e o dela vive cheio com 4 giga. Se ela usasse isso, ia perder tudo na primeira queda. E se limpar dado do navegador, vai embora também.

Salvaria a cópia? Eu sim, mando pro meu Drive, tenho disciplina. A faixa amarela depois de 7 dias ajuda. Camila não, ia clicar em "Depois" pra sempre. Eu teria que lembrar por ela.

### Fase 3 — a versão com conta

Aí sim, isso é o que eu preciso. Compartilhar o orçamento por convite no WhatsApp, cada lançamento mostrando quem lançou, atualizando sozinho no celular dela e no meu, e ainda ter a parte "só minha" pro meu bico. Acaba a briga da planilha. E ainda resolve o problema do celular dela cair na água.

Criaria a conta, sim, no primeiro mês. Com e-mail, no meu Gmail, que eu uso com gerenciador de senha. Número de celular eu só daria se fosse um número só pra código, que é o que eu já faço, porque chip eu troco. Se amarrar a conta ao número e eu trocar de chip de novo, vira dor de cabeça. Sem senha pra decorar é bom, mas aí o e-mail precisa ser meu de verdade. E Camila é o ponto fraco: ela usa e-mail só da escola e esquece a senha. Eu mesmo ia ter que criar e entrar com ela, e se perder acesso ao e-mail da escola, perde a conta. Aí eu ia ajudar a botar um Gmail dela.

Subiria o que já lancei, sim, tenho pouca coisa e quero tudo no mesmo lugar.

O que me faria desistir na hora: pedir CPF, dado do banco, ou a conta ficar obrigatória. Como é opcional e só pede e-mail e apelido, de boa.

Alguém convencendo: eu convenço Camila, que topa se for fácil. Ninguém me impediria.

Garantia que pesa mais: poder exportar tudo e apagar a conta. Isso me dá saída. O que falta: o criador consegue ver os lançamentos e só promete não olhar, sem ninguém conferindo. Eu queria criptografia que nem ele consiga ler, ou pelo menos que o código aberto mostre isso. Pra mim, com R$ 5.900 e dívida da moto, é aceitável, não é dado de banco, mas quero saber disso claro. E projeto de uma pessoa só me preocupa se sumir, mas o aviso de 60 dias e o exportar cobrem.

CONTA: sim

### Fase 4 — riscos

Os que pesam: o 5 (criador vê e ninguém audita) e o 1 (vazamento), mas eu já tinha pensado nisso. O dado é gasto e dívida, não é senha nem banco, então eu aguento. O 7 também pesa pra mim e Camila: no compartilhado fica tudo visível e o histórico de quem lançou, vai ter discussão de "quem comprou isso?", mas é justamente o que a gente quer, transparência. Só o bico eu deixo na parte "só minha".

O 2 (golpe) eu já conheço, quase caí no do cashback. Eu sei que código ninguém pede, mas Camila clicaria. Eu teria que avisar ela. O 3 eu resolvo cadastrando e-mail, e a gente trocou de chip, então já sei como dói. O 4, internet, é ok. O 6 e o 8 são normais de projeto pequeno, desde que dê pra exportar.

Nenhum me faz desistir da conta. Mudo de ideia nenhuma, só fico mais atento: usar e-mail, não número, e exportar uma cópia de vez em quando mesmo tendo conta.

Pra confiar mais: código aberto auditado ajuda muito, eu tenho formação em Administração mas dá pra alguém de TI conferir. Alguém conhecido usando, e o aviso de que o código mostra que nem o criador lê (criptografia) seria o ouro. App na loja não é prioridade, mas ajudaria a Camila a achar fácil. Empresa não preciso.

Recomendaria sim, pra casal que briga com planilha. Pra quem tem pouca paciência com e-mail e senha, talvez com ressalva.

Nota de chance de estar usando em 3 meses: 8.

---

## Elisângela Vieira da Silva

### Fase 1 — problema

Hoje eu controlo no caderno de pedidos e olhando o extrato da maquininha. Casa e negócio ficam tudo misturado, eu sei que tá errado mas num dá tempo de separar. A maquininha mostra o que entrou, o que saiu de ingrediente, gás, embalagem, eu tenho que lembrar de cabeça. No fim do mês eu num sei se lucrei ou se só girei dinheiro. Ainda devo R$ 4.200 a fornecedor e a parcela da batedeira.

Perder dado? Foi o pior. Troquei de chip duas vezes e na última perdi o WhatsApp comercial, oito meses de pedido e de preço combinado com cliente. Não voltou nada. Eu fiquei sem saber o que tinha combinado com quem. Foi um prejuízo danado.

Uso o celular, um Moto G32, e quando preciso de tela maior pego o notebook da minha filha, que fica no quarto dela e ela usa pra tarefa da escola. Então é mais de um aparelho, sim, mas o notebook não é meu.

Conta em app e arrependimento? Já, vários. Tem o Gmail do MEI que eu lembro a senha, mas o do Instagram é outro e já fiquei sem conseguir entrar. Criei coisa e esqueci qual e-mail usei.

Golpe: invadiram meu Instagram e pediram Pix pras minhas clientes, em meu nome. Levei semanas pra recuperar. Fiquei com vergonha com cliente. Por isso eu desconfio de plataforma que some ou que pede tudo. Confio no banco da maquininha e no Google.

### Fase 2 — produto

Primeira reação: gostei que é site e não pede cadastro, nem CPF, nem senha. Depois do que me aconteceu com Instagram, isso conta muito. E o "Quem me deve" com o botão de cobrar no WhatsApp é bom demais, que eu vendo fiado pra cliente de festa. O relatório do ano também ajuda pra declaração do MEI.

Primeiro eu ia na parte Negócio, lançar uma venda de bolo de pote e um gasto de ingrediente pra ver como fica o resultado. Depois ia lançar o fiado das clientes.

O que não entendi: "neste navegador, neste aparelho". Se eu abrir no notebook da minha filha, vai tá tudo vazio? E se eu limpar o Chrome do celular ou trocar de chip, perde? Isso eu já vivi. Também não entendi direito o que é CSV.

Dados só no aparelho: por um lado é bom, ninguém invade nem usa meu dado. Por outro lado é exatamente o meu problema, perder no celular. Meu celular é o que eu mais perco coisa.

A cópia: salvava sim, mandava pro meu WhatsApp e pro Drive, que eu já uso. Mas eu ia esquecer de fazer, então a faixa amarela ajuda. Só que no notebook da minha filha eu teria que restaurar toda vez, e aí volto a ter duas versões diferentes. Dá trabalho.

### Fase 3 — a versão com conta

Criava, sim. Isso aqui é justamente o que eu preciso: entrar do meu celular e do notebook da minha filha sem perder pedido de cliente. Perder oito meses de encomenda me ensinou.

Com e-mail, não com celular. Meu número eu já troquei duas vezes, e foi aí que perdi tudo. Se a conta fosse amarrada no número e eu trocasse de chip de novo, ia ter que explicar pro sistema que sou eu, e eu já passei por isso com o Instagram. Gmail do MEI eu lembro a senha e é do Google, que eu confio. Número é o que eu passo pra cliente todo dia, o problema é pra onde vai. Mandar SMS com código pro mesmo número que muda, não gosto.

Subir o que já lancei: subia sim, senão pra que serve. Mas antes ia fazer a cópia em arquivo e mandar pro Drive, por garantia.

O que me faria criar: sem senha pra decorar, grátis, sem CPF nem banco. O que me faria desistir na hora: se pedisse CPF, ou se o código não chegasse no e-mail, ou se desse qualquer cara de golpe, tipo pedir mais dado.

Em casa: meu marido não ia ligar. Minha filha ia achar bom, porque ela é quem mexe no notebook, mas eu ia precisar entrar e sair da conta lá, porque o notebook é dela. Ia ter que lembrar de sair pra não ficar meu negócio aberto pra ela e as amigas.

A garantia que mais pesa: poder exportar tudo e a cópia em arquivo continuar existindo. Se a coisa sumir, eu tenho meu arquivo. E o aviso de 60 dias se parar. A que falta: me incomoda ser uma pessoa só, sem empresa. Se ele sumir, ou o servidor cair, quem responde? Eu desconfio de plataforma que some. E ele conseguir ver meus lançamentos, quanto a cliente deve, preço combinado... eu ia lançar sem nome completo de cliente. Mas mesmo assim, o benefício é maior que o medo.

CONTA: sim

### Fase 4 — riscos

Os que mais pesam pra mim: o 2, o golpe, porque eu já vivi, e mensagem falsa com "seu código é" é a cara do que fizeram no meu Instagram. O 3 eu já escapei por usar e-mail. O 6, uma pessoa só, me preocupa por causa do que eu falei de plataforma que some. O 1 e o 5 também, porque tem nome de cliente e fiado, mas eu lançaria só o primeiro nome.

Mudar de ideia? Não, não me faz desistir. O risco que eu tenho hoje, perder tudo no celular, é maior e já aconteceu. Eu seguiria com a conta, só tomando cuidado: e-mail, sem nome completo, e cópia em arquivo no Drive de vez em quando.

O que faria eu confiar mais: alguém conhecido usando, uma colega de MEI ou o contador indicando. E se tivesse um aplicativo na loja, melhor. Código aberto auditado eu nem sei o que é, mas se o contador ou o banco da maquininha dissesse que é bom, eu acreditava.

Recomendaria, sim, pras colegas que vendem pelo Instagram, mas dizendo pra usar e-mail e fazer a cópia. Pra quem tem dado muito sensível, eu ficava com pé atrás.

Nota: 7. Se existir e a conta funcionar sem me dar dor de cabeça, eu ainda tava usando em três meses, principalmente pelo fiado. O que pode derrubar é eu esquecer de lançar na correria.

---

## Wellington Cavalcanti Barros

### Fase 1 — problema

**Como controlo o dinheiro hoje?** Rapaz, é no bloco de orçamento que eu deixo com o cliente e num WhatsApp comigo mesmo. Mando áudio, foto da nota, "gastei tanto de fio". Só que o material eu sempre perco a conta de quanto cobrei. Acabo no fim do mês sem saber direito o que sobrou. Tenho R$ 6.500 devendo de ferramenta e cartão, e isso pesa.

**Já perdi dado ao trocar ou perder o celular?** Já, e doeu. Furtaram meu celular na obra com todas as fotos de serviço feito, era meu portfólio. Perdi tudo. E troquei de número quatro vezes, quando o chip dá problema, e toda vez perco contato de cliente.

**Uso mais de um aparelho?** Não, só tenho esse Galaxy A04s, com a tela rachada. Ando com ele na caixa de ferramenta.

**Já criei conta em app e me arrependi?** Tenho uns 20 app, entro quase tudo com o Google. O Gmail eu criei foi pra Play Store, nem lembro a senha, mas o celular nunca pede, então vai. Arrependimento assim grande não lembro não.

**Já caí em golpe?** Nunca caí. Já chegou mensagem de "banco" pedindo atualização, eu apaguei na hora.

### Fase 2 — produto

**Primeira reação:** Achei bom. Site, não baixa nada, não pede cadastro, é de graça. Pra mim isso é o melhor, porque se me pedir um monte de coisa eu largo. O "Negócio" com o fiado e o "Cobrar" no WhatsApp é a parte que me interessa, cliente me deve e eu esqueço.

**O que eu faria primeiro:** Ia no Negócio, botava o serviço que fiz e quanto gastei de material, no lançamento rápido, "fio 2,5 mm 180". Se for rápido assim, eu uso. Se tiver que digitar muita coisa em obra, com a tela rachada e a mão suja, não vai.

**O que não entendi:** Essa parte de "período" e "CSV" não entendi direito, CSV nem sei o que é. E "só neste navegador" também: qual navegador? O Chrome do celular? Se eu limpar, some?

**Dados só no aparelho:** Olha, não me incomoda ninguém ter meus dados, eu já dou número pra todo mundo. O que me preocupa é o contrário: se furtarem o celular de novo ou o chip der problema, perdo tudo, já aconteceu. Dado só no aparelho pra mim é risco, não proteção. Gostei de ter o nome de quem fez e o código aberto, tem endereço, eu confio mais.

**Salvaria a cópia?** Salvaria se fosse um toque e mandasse pro meu WhatsApp, que eu já uso assim. Mas ia esquecer. A faixa amarela ajudava. Fazer por conta própria toda semana, não faço.

### Fase 3 — a versão com conta

**Criaria a conta?** Criaria. Isso aí resolve justo o que me aconteceu: celular furtado, perdi tudo. Se é opcional, sem senha e é só um código, é coisa de um minuto, e é isso que eu exijo. Sem senha é ótimo, que eu não lembro nem a do Gmail.

**Celular ou e-mail?** O número eu dou pra todo mundo, não me importa. Mas eu já troquei de chip quatro vezes e perdi contato cada vez. Se eu perder o chip, o código vai pra um número que eu não tenho mais, aí perdi a conta também, que besteira. Então ia de e-mail, o Gmail do celular já tá logado e o celular nunca pede senha. Só ia ter que ver como entro se trocar de aparelho, que a senha eu não lembro.

**Subiria o que já lançou?** Subia. Não tem muita coisa, e o ponto é justo não perder.

**O que me faria criar:** ser rápido, não pedir CPF nem senha, e saber que meu serviço e meu fiado não somem se me furtarem de novo.

**O que me faria desistir na hora:** se pedisse muita coisa, ou demorasse, ou travasse na obra com sinal ruim. Aí fecho e deixo pra lá.

**Alguém me convenceria ou impediria?** Minha esposa ia dizer pra criar, ela vive reclamando que eu perco as coisas. Ninguém me impediria. Poderia compartilhar o orçamento com ela, até.

**Qual garantia pesa mais e qual falta?** Pesa mais a cópia de segurança todo dia e poder exportar tudo. A que falta pra mim é CNPJ e endereço: eu confio em quem tem. Projeto de uma pessoa só, sem empresa, me deixa com um pé atrás, e se ele parar? Mas o aviso de 60 dias ajuda. Ele poder ver os lançamentos não me tira o sono, não tenho segredo.

CONTA: sim

### Fase 4 — riscos

**Quais pesam pra mim?** O do chip (3) eu já tinha pensado, por isso vou de e-mail, e é bom que dê pra cadastrar os dois. O da internet (4) pesa: em obra o sinal é ruim, tem que abrir mesmo sem sinal. O de uma pessoa só (6) me deixa com um pé atrás, já falei. O vazamento (1) e o criador ver (5) não me pesam muito, meus dados são fiado e material, não tenho o que esconder. O golpe (2) eu conheço, apago mensagem de "banco" na hora e nunca passo código.

**Algum me faz mudar de ideia?** Não, nada disso me faz desistir, só fico mais atento.

**O que precisaria pra confiar mais:** alguém conhecido usando, um colega eletricista ou o contador do MEI indicando. Um endereço e um CNPJ também, que é o que eu olho. Aplicativo na loja ajudava, que eu acho mais sério que site.

**Recomendaria?** Talvez, pra colega de obra que perde nota e fiado. Só depois de eu ver que funciona no meu celular.

**Nota pra estar usando em 3 meses:** uns 6. Se for rápido na obra eu fico, se atrapalhar eu largo, como todo app.

---

## Sandra Regina Medeiros Lins

### Fase 1 — problema

Rapaz, eu controlo tudo em planilha do Excel, que eu mesma montei. Tem aba de caixa, de estoque e de contas a pagar, uso PROCV e tudo. A loja fatura uns 22 mil, eu retiro 4 mil pra mim, e ainda devo 18 mil de capital de giro, então não posso vacilar. Misturar loja com casa eu tento não fazer, mas a verdade é que o caixa da loja é o que me segura.

Já perdi dado, sim, e foi sofrimento. O HD externo onde eu guardava o backup da planilha queimou, e o pen drive tinha versão de quatro meses atrás. Tive que refazer o estoque na mão, peça por peça. Nunca mais.

Uso vários aparelhos: iPhone 12 (tenho 18 GB livres), notebook na loja e desktop em casa. O funcionário usa o computador da loja e eu evito dar minha senha pra ele.

Criar conta em app e me arrepender? Já, tem uns que cobram depois, aí eu desconfio de plataforma que faz isso. Desses eu fujo.

Golpe: o WhatsApp da loja foi clonado e o bandido pediu Pix a cliente. Bloqueei em duas horas, mas foi um susto danado. Por isso só dou o número da loja, nunca o pessoal. Tenho dois e-mails, o Gmail e o do contador, lembro dos dois, e uso gerenciador de senha.

### Fase 2 — produto

Primeira reação: achei limpo e o texto de privacidade é honesto, gostei de ter dito quem fez, sem propaganda, sem empréstimo. Sem cadastro e sem CPF, por mim ótimo. Mas olhando como dona de loja: é bem de MEI pequeno, de bolo de pote. A minha loja tem fornecedor a prazo, 18 mil de dívida, funcionário e comissão. Isso aí não vejo.

O que eu faria primeiro: abriria o Negócio, criaria o período de novembro e lançaria umas vendas e uns gastos pra ver como se comporta. Ia testar o fiado, que eu tenho muito cliente de crediário. E o relatório pro contador, porque o meu contador pede planilha mesmo. Importar do meu Excel eu queria, mas não vi se dá.

O que não entendi: se eu abro no notebook da loja e no desktop de casa, vejo a mesma coisa? Pelo que li, não, porque fica só no navegador daquele aparelho. E principalmente: como separo o que o funcionário vê do que eu vejo? O funcionário usa o computador da loja. Se ele abre o navegador, vê tudo, inclusive minha retirada. Isso pra mim é o ponto. E se alguém limpar o navegador, perde tudo?

Dados só no aparelho: pro golpe, é bom, porque não tem servidor pra vazar nem conta pra clonar, eu gosto. Mas pra mim, que já perdi HD, é arriscado. Aparelho quebra, navegador limpa. Eu confio mais em o dado estar num lugar só se eu tiver uma cópia segura.

A cópia: salvaria sim, toda semana. Mandar pro meu Drive ou pro Gmail eu faço sem problema, porque o arquivo sou eu que guardo. A faixa amarela me lembrar é bom. Só que depender de eu lembrar é o que me queimou antes com o pen drive.

### Fase 3 — a versão com conta

Criaria, sim, e logo no primeiro mês. Isso resolve exatamente o que me queimou: HD que queima, pen drive velho, navegador limpo. E o mesmo dado no notebook da loja e no desktop de casa, atualizando sozinho, é o que eu faço hoje na mão.

Com e-mail. O número do celular eu não dou, o do chip é da loja e o pessoal eu nunca dou. Mas tem coisa: se o código vai pro número da loja e esse número é clonado de novo, o bandido entra na minha conta. Por e-mail eu tenho gerenciador de senha e o Gmail com verificação, me sinto mais segura. Usaria o Gmail, não o do contador. Se só tivesse SMS, eu pensava duas vezes.

Subiria o que já lancei? Primeiro eu testava uns dias com dado de teste, depois subia. O dado da loja é meu faturamento, minha dívida, minha retirada. Não subo no escuro.

O que me faria criar: não ter senha pra decorar nem CPF, ter exportar tudo a qualquer hora (isso pra mim é a saída de emergência), e a parte "só minha" mais o convite. Se eu conseguir deixar o funcionário ver só venda e fiado e eu ver a retirada e a dívida, aí eu realmente começo. Do jeito que está, é o que eu quero.

O que me faria desistir na hora: cobrança depois. Se aparecer plano pago escondido, eu apago a conta e exporto. Já vi plataforma assim. Ele diz que é grátis e sem propaganda, então eu cobro isso.

Casa e trabalho: meu marido não ia atrapalhar. O contador ia gostar, se eu pudesse convidar ele só pra ver. O funcionário não ia reclamar, ele nem precisa saber da minha parte. Ninguém me impediria.

Garantia que mais pesa: exportar tudo a qualquer momento e apagar a conta. A que falta: ele é uma pessoa só, sem empresa, e ele mesmo consegue ver meus lançamentos. Ele promete não olhar. Confio em banco, em Google, em contador, que tem empresa e responde na lei. Uma pessoa só... se ele sumir, tenho 60 dias pra exportar, ok, mas e se ele for hackeado? Faltava alguém de fora conferindo, ou os dados criptografados que nem ele lê.

CONTA: sim

### Fase 4 — riscos

Pesa o 5 e o 1 juntos: ele vê tudo e se invadirem o servidor, sai fiado, nome de cliente, dívida. Cliente meu é gente da cidade, eu respondo por isso. O 2, golpe imitando o site, me preocupa porque já passei por clone; eu só abriria o site digitando o endereço salvo, nunca por link de mensagem. O 6 também, é uma pessoa só. O 3 eu resolvo com e-mail. O 7 é importante pra mim, tenho que lembrar de pôr a retirada na parte "só minha". O 4 e o 8 não me incomodam muito, desde que não cobrem de repente.

Mudar de ideia? Não, continuo criando. Mas eu subiria menos coisa: sem nome e WhatsApp do cliente no começo, só o valor do fiado. Os riscos me deixam cuidadosa, não me fazem desistir, porque o risco de perder planilha eu já vivi e sei o que custa.

Pra confiar mais: contador meu usando e recomendando, isso pesa muito. Código aberto auditado por alguém de fora, ou os dados criptografados de verdade. Aplicativo na loja também ajudaria. Empresa e CNPJ, de preferência.

Recomendaria sim pra uma amiga com loja pequena, falando dos limites: faça cópia, ponha só o necessário e não passe link de mensagem. Pra mim ainda falta a separação funcionário/dono estar bem feita.

Chance de estar usando daqui a 3 meses: 7.

---

## Genival Soares da Hora

### Fase 1 — problema

**Como você controla o dinheiro hoje?**
Rapaz, é no caderno do fiado e no extrato da maquininha. Todo dia eu confiro o extrato, de manhã e de noite. O que entra eu vejo ali. O que sai pro distribuidor eu sei de cabeça e nos cheque pré-datado, que eu tenho tudo anotado. Planilha nunca usei, não sei nem pra que serve. No fim do mês eu sei mais ou menos se sobrou, e olhe que devo uns cinco mil aos distribuidor, então não sobra muito não.

**Já perdeu anotação, foto, conversa ou dado ao trocar ou perder o celular?**
Já. Perdi o aparelho antigo com o contato de tudo que era fornecedor. Foi um sufoco, tive que ir de fornecedor em fornecedor anotando de novo, à mão, no caderno. Por isso eu gosto de caderno, caderno não some do nada.

**Usa mais de um aparelho?**
Não. Só esse Samsung A10 que a minha filha configurou. Nem gosto dele, uso pra ligação, WhatsApp, o app da maquininha e o do banco. Só.

**Já criou conta em app e se arrependeu?**
Crio nada. Tenho três app: o banco, a maquininha e o zap. O e-mail Gmail foi minha filha que fez em 2019, eu nunca abro e nem lembro a senha. Pra mim conta nova é dor de cabeça.

**Já caiu em golpe?**
Caí, e foi feio. Um homem ligou dizendo que era do banco, falou de compra suspeita, mandou eu instalar um aplicativo de acesso remoto, e tirou quatro mil e trezentos da conta do mercadinho. O banco só reconheceu uma parte. Depois ainda tentaram outro golpe e eu troquei o número do chip. Desde então eu desconfio de tudo. Senha, nem minha mulher sabe de tudo.

### Fase 2 — produto

**Primeira reação:**
Hum. Site sem cadastro, sem senha, sem CPF, de graça... pra mim isso já é meio ponto a favor, porque o que me pede dado é o que me deu prejuízo. Mas também desconfio: de graça, feito por um rapaz que eu nunca vi, "projeto pessoal de estudo". Não tem agência, não tem gerente. Quem eu procuro se der problema? Agora, é bom que não peça nada. Já o negócio de fiado e "Quem me deve" me chamou a atenção, que o meu caderno do fiado é a coisa que mais me dá trabalho.

**O que eu faria primeiro:**
Pedia minha filha pra abrir pra mim. Sozinho eu não ia achar. Se desse, eu ia direto no Negócio, botar o fiado dos clientes. Não ia botar o número de ninguém no começo, só o nome e o valor, que WhatsApp de cliente eu não entrego em site que não conheço. Os gastos com distribuidor, talvez, depois.

**O que não entendi:**
"Navegador", "CSV", "extrato em arquivo", "backup do módulo" eu não entendi nada. Importar extrato do banco então, nem pensar, não vou botar extrato do banco em canto nenhum depois do que passei. E essa história de "salvar cópia" e "restaurar" eu não sei direito o que é arquivo no celular, a minha filha é que mexe.

**Dados só no aparelho:**
Isso eu gostei. Ficar só no meu celular, não indo pra servidor, é melhor do que tá na mão de um estranho. Mas tem o outro lado: eu já perdi um aparelho. Se perder esse A10, perdeu tudo que eu botei? Aí vou ficar igual perdi os contatos. Por isso caderno eu não largo.

**Salvaria a cópia?**
Salvava, se a filha me ensinasse. Mandar pro meu WhatsApp eu até mando, que é o único lugar que eu sei mexer. Drive eu não tenho conta, não vou criar. A faixa amarela me lembrando eu até acho boa, porque se não, esqueço.

### Fase 3 — a versão com conta

**Criaria a conta?**
Não. Olhe, eu lhe falo sério: servidor alugado, o rapaz consegue ver meus lançamento, "promete que não olha"... Prometer todo mundo promete. O homem que me tirou quatro mil e trezentos também falava bonito. Sem empresa, sem CNPJ, sem agência, sem gerente. Quem eu cobro se sumir? Eu confio no banco porque tem prédio, tem gerente com nome. Aqui é uma pessoa só.

**Celular ou e-mail?**
Se um dia fosse criar, era celular, porque o e-mail eu nem abro e não lembro a senha. Mas dar meu número em site que eu nunca vi... depois da tentativa de golpe eu já troquei de chip uma vez. Receber código por SMS e digitar eu sei, mas o código por SMS é justamente o que o golpista pede pra gente. Aí fica a cabeça mexendo. Eu ia achar até que isso era golpe.

**Subiria o que já lançou?**
Não. Meu fiado e minhas dívidas com distribuidor lá no servidor de um estranho? Não.

**O que me faria criar e o que me faria desistir?**
Criar: só se o meu gerente, o de carne e osso, dissesse "pode usar, eu conheço". Ou se minha filha garantisse e cuidasse de tudo. Desistir na hora: pedir número, falar que o dono vê os dados. Só isso já me derruba.

**Alguém convenceria ou impediria?**
Minha filha convenceria, ela é quem entende e eu confio nela. Minha mulher impediria, ela é mais desconfiada ainda. E ela nem sabe a minha senha de tudo.

**Qual garantia pesa mais e qual falta?**
Pesa mais o "apagar a conta" e o "exportar tudo", que é ter como sair. Falta alguém que não seja o próprio dono conferindo, e falta gente de verdade, empresa, pra eu reclamar. Perder o celular me preocupa, é verdade, mas eu prefiro salvar a cópia no meu zap do que botar na mão de estranho.

CONTA: não

### Fase 4 — riscos

**Quais pesam?**
O do golpe pesa muito, que foi o que me aconteceu, e o do vazamento, porque tem nome de cliente e dívida minha. O de ver os dados e ninguém conferindo, já falei. O de perder o número também me pega, que eu já troquei de chip e sem e-mail eu ficava perdido. E projeto de uma pessoa só que pode parar, aí eu fico sem nada de novo.

**Mudo de ideia sobre a conta?**
Não, só reforça. Ler essa lista toda me deixa mais seguro de ficar sem conta, usando o site do jeito de agora, que não pede nada e fica no meu aparelho, e salvando a cópia no zap.

**O que precisaria existir pra eu confiar mais?**
Aplicativo na loja, de empresa de verdade. Alguém que eu conheço usando, tipo outro dono de mercadinho aqui da rua. O gerente do banco indicando, ou o contador. Código aberto auditado não me diz nada, eu não sei ler isso. O que pesa é gente conhecida e empresa com endereço.

**Recomendaria a versão com conta?**
Pra alguém, não. A versão de agora, sem conta, talvez eu recomende pra um colega que tenha fiado, se der certo comigo. Com conta, não.

**Nota de 0 a 10 de chance de ainda estar usando daqui a 3 meses:**
4. Se a filha ajeitar pra mim, uso pro fiado. Sem ela, largo e volto pro caderno.

---

## Thaís Cristina Moraes de Sá

### Fase 1 — problema

**Como controlo o dinheiro hoje?** Planilha do Google, visse. Tem fórmula, gráfico, importo o extrato por CSV e tenho um script que categoriza sozinho. Já uso há seis anos, em cima da mesma conta. Sou analista fiscal, então planilha é meu habitat. Sobra uns R$ 1.200 por mês, vai pra Tesouro e CDB. Essa lista aí de caderninho e "olho o saldo e torço" não é a minha, não.

**Já perdi anotação, foto, conversa ao trocar/perder celular?** Do celular, não. Troco de aparelho a cada dois anos e a planilha continua igualzinha, porque tá na nuvem. Perdi dado uma vez só: um app de hábitos que fechou e não deixava exportar. Perdi dois anos de histórico. Aquilo me marcou. Hoje a primeira pergunta que eu faço a qualquer app é "como eu tiro meus dados daqui?".

**Mais de um aparelho?** Uso. iPhone 13, meu notebook e o do trabalho. Tem que funcionar em mais de um, senão nem olho.

**Já criei conta em app e me arrependi?** Tenho umas 80 contas e apps, a maioria entrando com o Google. Já me arrependi sim, o do hábitos foi um. Por isso eu prefiro login com Google e gerenciador de senha, e tenho três e-mails: o pessoal, o do trabalho e um de backup.

**Já caí em golpe?** Caí não, mas quase. Uma falsa vaga no LinkedIn pedindo CPF e foto do documento. Desconfiei da taxa que cobraram e larguei. Meu número de telefone eu dou pra 2FA, pra marketing não. Chip é Vivo pós-pago, o mesmo número desde 2015.

### Fase 2 — produto

**Primeira reação:** Olha, achei bem feito e honesto, até gostei do "não pedimos CPF nem cadastro" e do código aberto no GitHub, que eu mesma ia ler. Mas pra mim, que já tenho planilha com script, é "e daí?". Fiz isso seis anos atrás. O lançamento rápido é bonitinho, mas minha planilha já importa CSV e categoriza sozinha.

**O que eu faria primeiro:** Abria o GitHub e olhava o código, depois ia direto no Importar CSV com um extrato meu pra ver se ele categoriza bem e se não duplica. Depois testava o "Salvar cópia" pra ver o formato do arquivo: se é JSON aberto que eu consigo ler ou se é um trem fechado. Isso decide tudo pra mim, depois do que aconteceu com o app de hábitos.

**O que não entendi:** Se eu usar no iPhone e no notebook, os dados são separados? Pelo que li, sim, cada navegador tem o seu e eu teria que ficar restaurando cópia na mão. Isso é um problema sério pra mim. Também não entendi se limpar o Safari apaga tudo. E o que acontece com o iPhone, que limpa dados de site que fica sem usar por um tempo?

**Dados só no aparelho:** Em privacidade eu gosto, nada de servidor é ótimo. Mas pra mim é um defeito prático: três aparelhos, e minha planilha hoje sincroniza sozinha. Dado só num navegador é frágil, uma limpada de cache e acabou. Eu sou controladora, não confio em um lugar só.

**Salvaria a cópia?** Salvaria, e com certeza, mas manualmente é chato. Eu ia querer que fosse um arquivo legível, e mandava pro meu Drive. Só que eu ia esquecer. Aquela faixa amarela de 7 dias ajuda. Mas eu não ia deixar meus dados principais num lugar que depende de eu lembrar de fazer backup.

### Fase 3 — a versão com conta

**Criaria a conta?** No primeiro mês, não. A sincronização é justamente o que me falta no site, então a conta resolve o defeito dele, mas não me dá motivo pra largar minha planilha. Ela já está na nuvem, já sincroniza, já tem o meu script. Eu ia testar com um extrato de mentira, não com meus dados de verdade. Meu dinheiro de verdade, de seis anos, não vai pra servidor de uma pessoa só que "promete não olhar", sem auditoria e sem empresa. Eu trabalho com fiscal, sei o que é promessa sem controle.

**Celular ou e-mail?** E-mail, com certeza, e um alias ou o e-mail de backup. Número de celular eu dou pra 2FA, pra marketing não, e aqui seria um cadastro de um app pequeno. SMS sem senha também me incomoda um pouco: quem clonar meu chip entra. Eu queria poder pôr chave de segurança.

**Subiria o que já lançou?** Subiria pouco, só um orçamento de teste. O resto não.

**O que me faria criar:** Código aberto, inclusive do servidor, que eu leia. Criptografia de ponta a ponta, que o criador nem consiga ver. Exportar em formato aberto. Aí eu até migrava.

**O que me faria desistir na hora:** Pedir CPF, e esse "o criador tecnicamente consegue ver os lançamentos". Isso pra mim pesa.

**Alguém me convenceria ou impediria?** Ninguém de casa influencia. Minha amiga que divide o apê talvez usasse pra dividir conta, e esse compartilhamento por convite no WhatsApp podia ser um motivo. Mas hoje a gente resolve por Pix e planilha também.

**Garantia que mais pesa:** Exportar tudo a qualquer momento (por causa do app de hábitos) e o aviso de 60 dias. **A que falta:** criptografia que impeça o criador de ver, e alguém de fora conferindo. Projeto de uma pessoa só sem CNPJ me preocupa se ele parar.

CONTA: não

### Fase 4 — riscos

**Quais pesam:** O 5 e o 1 juntos, que é o que mais pesa: criador vê tudo, sem auditoria, e se invadir vaza tudo. O 6 também, porque já perdi dois anos de histórico por app que fechou, e aí o aviso de 60 dias e o exportar são o que me protege. O 3 eu resolvo cadastrando e-mail. O 2 eu não temo muito, desconfio de mensagem com código, já quase caí em golpe e aprendi. 4 e 8 não me incomodam.

**Mudo de ideia sobre a conta?** Não mudou nada: já era não. Os riscos só confirmam. Também não me fariam desistir de usar o site sem conta, que é o que eu usaria pra um teste.

**O que precisaria existir pra confiar mais:** Código aberto auditado, inclusive do servidor, e criptografia de ponta a ponta, de forma que o criador não leia nada. Alguém de contabilidade ou dev conhecido usando também ajuda. Aplicativo na loja eu nem ligo.

**Recomendaria?** Talvez. Pra MEI ou pra quem não faz planilha, o "Quem me deve" com WhatsApp pronto é bom. Pra amiga que não sabe planilha, eu indicava a versão sem conta, com cópia salva no Drive. A com conta só depois de ver como ficou.

**Nota de 0 a 10 de estar usando daqui a 3 meses:** 3. Minha planilha continua mandando; eu usaria o site no máximo pra testar o importador.

---

## Diego Alexandre Pontes

### Fase 1 — problema

**Como controlo o dinheiro hoje?** Rapaz, controlo nada, pra ser sincero. Uso o bloco de notas do celular quando lembro e olho o extrato do banco digital. Sei que ganho 1.900 mais uns 300 de comissão, e que devo 3.200 no cartão e 900 do celular parcelado. O resto é no olho. Rotina mesmo eu não tenho.

**Já perdi anotação ou dado ao trocar/perder celular?** Já, e foi feio. Perdi o histórico de um jogo e perdi as notas do app financeiro. Eu usava Mobills, depois Organizze, anotei quatro meses direitinho. Aí troquei de celular, esqueci a senha, o link de redefinir foi pra um e-mail velho (Hotmail) que não uso mais e nem lembro a senha. Deixei pra lá. Quatro meses de anotação foram embora.

**Mais de um aparelho?** Tenho o celular, um Realme C55, e o PC em casa que uso pra jogar. Pra dinheiro, só o celular.

**Já criei conta em app e me arrependi?** Vixe, várias. Tenho uns 35 apps, muitos entram com o Google. Os pagos eu larguei quando exigiram plano pago pro que eu queria. Número de telefone eu dou tanto pra cadastro que já perdi a conta. Troquei de número duas vezes por promoção da TIM, então tem conta amarrada em número que nem é mais meu.

**Já caí em golpe?** Já. Invadiram meu Instagram com link falso de sorteio, cliquei e perdi o perfil. Desde então fico com um pé atrás, mas ainda dou meu dado fácil pra app. Confio mais no banco digital, pela praticidade. Governo, pouco.

### Fase 2 — produto

**Primeira reação:** Achei bom ser site, sem baixar e sem cadastro. Já fui queimado com conta, então "não pede login" me chamou atenção, foi o que me prendeu. Grátis também. Mas já vi coisa grátis que depois cobra o que importa, igual o Organizze. Aqui diz que é projeto de um cara só e o código é aberto. Não sou de programação, não vou conferir código, mas o fato de ter nome de quem fez ajuda um pouco.

**O que faria primeiro:** O lançamento rápido, escrever "mercado 52,30" e dar Enter. Isso é mais fácil que o bloco de notas, e esse é o meu teste. Depois eu tentava importar o extrato do banco digital em CSV, porque anotar tudo na mão eu já sei que largo. Lançaria também a parcela do celular como conta fixa e a do cartão.

**O que não entendi:** O que é CSV, tenho que ver como exporta no app do banco. "Neste navegador" também: se eu abro no Chrome do celular e depois no Firefox é outro? E se eu limpar o histórico do navegador, apaga tudo? Isso não ficou claro e me preocupa.

**Dados só no aparelho:** Por um lado é bom, ninguém invade, não tem senha pra esquecer e nem e-mail velho pra me ferrar. Por outro lado é exatamente o que me prejudicou antes: troquei de celular e perdi tudo. Aqui, se eu trocar de celular ou perder, perde se eu não tiver salvado a cópia. Então muda o problema de lugar.

**Salvaria a cópia?** Salvaria uma vez ou outra, porque mandar pro meu WhatsApp é fácil. Mas a verdade é que eu esqueço. A faixa amarela depois de 7 dias ajuda. Sem ela, eu não faria sozinho.

### Fase 3 — a versão com conta

**Criaria a conta?** Criaria, mas só se eu já estivesse usando o site e vendo que presta. Dos meus problemas, perder dado ao trocar de celular é o que mais me pegou, e isso a conta resolve. Sem senha é ponto grande, porque senha foi justamente o que me fez perder o Organizze.

**Celular ou e-mail?** E-mail, o Gmail. Número de celular não dou mais fácil, troquei de chip duas vezes por promoção da TIM, e aí o código ia pra um número que já não é meu e eu perdia a conta de novo. O Gmail eu lembro a senha e uso há anos. O Hotmail velho nem pensar.

**Subiria o que já lancei?** Subiria, sim, não tem porque deixar de fora. Se vou criar conta é pra não perder.

**O que me faria criar:** Ver que é mais fácil que o bloco de notas, e ter o código chegando rápido no Gmail. Sem CPF e sem banco, tá bom.

**O que me faria desistir na hora:** Se o código demorasse ou não chegasse. Se pedisse mais coisa que apelido e e-mail. Se começasse a cobrar plano pago por algo que eu já usava, igual o Mobills, aí eu saía na hora.

**Alguém de casa ou do trabalho:** Meus pais não iam opinar, nem usam isso. Colega de loja talvez dissesse "cuidado com golpe", e eu concordo, mas aqui ele não pede senha nem banco. Compartilhar com ninguém, uso só pra mim.

**Qual garantia pesa mais:** Exportar tudo e poder apagar a conta. Sabendo que posso tirar meus dados quando quiser, fico mais tranquilo. O aviso de 60 dias se o projeto parar também ajuda. **A que falta:** o criador consegue ver meus lançamentos e só promete não olhar. É um cara só, sem empresa. Se sumir, minha preocupação é o app sumir de repente igual já vi acontecer. Só diria o gasto bobo de mercado de qualquer jeito, então não me assusta tanto, mas confiança ainda não é total.

CONTA: sim

### Fase 4 — riscos

**Quais pesam:** O 2, golpe, é o que mais me pega, porque já caí no do sorteio. Se chegar mensagem "sua conta será apagada, clique aqui" eu até desconfio, mas já vi gente cair, e eu mesmo. O 3 eu já resolvi usando e-mail. O 6, de o cara sumir, pesa porque já larguei app por isso, mas com aviso de 60 dias dá pra exportar. O 1 e o 5, vazar ou o criador ver: o que eu lanço é gasto de mercado e parcela, nada que me quebre. Não é banco. Já o 8, limite no futuro, me incomoda, porque foi isso que fez eu largar o Mobills.

**Mudaria de ideia sobre a conta?** Não. Os riscos são do tipo que já existe em tudo que uso, e o risco de perder dado, que já vivi, é pior que o de vazar gasto de mercado. Só ficaria mais ligado em mensagem falsa.

**O que faria confiar mais:** Alguém conhecido usando, principalmente colega de loja. Aplicativo na loja também passa mais confiança, mesmo sendo grátis. Código aberto auditado não pesa nada pra mim, não entendo.

**Recomendaria?** Talvez. Pra colega que já perdeu dado de app, sim. Mas só depois de eu mesmo usar um tempo e ver que não larguei.

**Nota de 0 a 10 de estar usando em 3 meses:** 5. Eu largo fácil, e o teste é ser mais fácil que o bloco de notas. Se o lançamento rápido for mesmo rápido, passa disso.

---

## Fernando Augusto Bezerra Campos

### Fase 1 — problema

Rapaz, eu vivo disso, né? Sou contador, tenho uns 90 MEIs e micro. O escritório eu controlo em sistema contábil pago e planilha. Em casa também é planilha, nada de caderninho. Dívida zero, só o carro financiado.

O que me frustra é o cliente: manda tudo em foto no WhatsApp, nota, comprovante, tudo misturado. Eu digo toda semana: guarda a nota e separa a conta pessoal da do negócio. Eles ouvem e fazem o contrário. Vende fiado, anota no caderno, mistura com o dinheiro de casa, e no fim do mês não sabe se teve lucro ou se só girou dinheiro. Isso é a realidade da maioria.

Perder dado já perdi, e foi feio. O servidor local do escritório pifou, o backup em nuvem estava desatualizado e eu tive que reconstruir três meses de lançamento de cliente. Três meses! Foi na unha. Desde então backup pra mim é religião, e eu desconfio de quem diz "tá salvo" sem eu ver onde.

Uso vários aparelhos: iPhone 14, notebook e o desktop do escritório. Tenho quatro e-mails (pessoal, do escritório, do sistema e do cliente), gerenciador de senhas e 2FA em tudo. Chip é Claro pós-pago, dois números, tenho há anos.

Conta em app e arrependimento? Já, claro. Quando é app novo, sem histórico, eu crio com e-mail descartável ou deixo de criar. Já fiquei com conta esquecida lá com dado meu e nunca sei se apagaram.

Golpe: eu mesmo quase paguei um boleto de DAS falso. Quase. Cliente meu já caiu, mais de um. O boleto vem com o valor certinho, o nome certinho, e o código de barras vai pra outro lugar. Por isso eu só confio em governo pro que é fiscal, banco grande e empresa que tem política clara escrita. App novo, sem histórico, eu fico com o pé atrás.

### Fase 2 — produto

Primeira reação: olha, pra mim, pessoal, é meio que "finalmente". Sem cadastro, sem CPF, sem senha, nada indo pra servidor. Do ponto de vista de LGPD isso é o melhor cenário: se o dado não sai do aparelho, não existe controlador no meio, quem trata o dado é o próprio usuário. Eu respiro aliviado. Mas ao mesmo tempo o cético aqui pergunta: "projeto pessoal de estudo" de um cara só. Quem garante que amanhã o site continua no ar? Sem histórico, né. O código aberto no GitHub ajuda, mas cliente meu não vai ler código, e eu também não vou ficar auditando. Eu confio mais por ser sem servidor do que por promessa.

O que eu faria primeiro: abria o "Sobre e privacidade", li o texto inteiro, e conferia no navegador (aba de rede) se realmente não sai nada. Depois eu ia no Negócio, lançava umas vendas de mentira, um fiado, e baixava o "Relatório do ano" e o "Baixar para o contador" pra ver se a planilha presta. Isso é o que me interessa: se vem em formato que eu importo no meu sistema ou pelo menos abro no Excel sem retrabalho.

O que eu não entendi: onde exatamente fica guardado, "só neste navegador". Se o cliente limpar o histórico do Safari, ou trocar de navegador, ou o iPhone limpar o site por falta de uso, perde tudo? Isso tem que estar clarão. E se o MEI abrir no celular e no computador, são dois bancos separados? Ficou vago. Também não entendi se o "Vendido" do relatório já separa o que é comércio, serviço, indústria (o MEI tem limite e a DASN pede isso), e não vi nada de nota fiscal nem de limite de faturamento de R$ 81 mil, que é a primeira coisa que eu olho no MEI.

Dados só no aparelho: pra privacidade, ótimo. Pra segurança contra perda, é um risco enorme, e eu já passei por isso, backup desatualizado. Meu cliente MEI é justamente o que não faz backup. Então a faixa amarela de 7 dias é boa, mas ele vai clicar em "Depois" pra sempre.

Salvaria a cópia? Eu, sim, e mandava pro meu Drive. Por hábito, por trauma. O cliente: a maioria não, a não ser que eu mande ele fazer, e aí eu viro o backup dele, o que me gera trabalho que eu não cobro. Se eu fosse indicar, eu diria: toda sexta, salva a cópia e manda pro meu WhatsApp. Aí vira rotina do escritório.

### Fase 3 — a versão com conta

Eu criaria a conta? No primeiro mês, eu não. Explico. Eu já tenho meu backup, meu sistema, minha planilha. Pra mim o dado do app seria teste, não é coisa que eu dependa. E aí eu ia continuar sem conta, salvando cópia no Drive. Uma conta que o próprio criador, sozinho, consegue ver o lançamento de todo mundo, num servidor que ele aluga, sem ninguém auditando, sem CNPJ... como contador eu não coloco dado de cliente MEI nisso, ponto. Quem é o controlador? Uma pessoa física. Quem é o operador, a nuvem? Tem contrato? Se vaza, quem responde perante a ANPD? Ele promete não olhar, mas promessa não é controle. Pior: o dado financeiro do cliente passa a sair do aparelho e o dono do app vira controlador sem estrutura pra isso. Eu não indico pra cliente com a versão assim.

Celular ou e-mail: se um dia eu criasse pra testar, seria e-mail, e o e-mail do cliente ou um que eu uso pra isso, nunca o meu principal. Celular não, porque SMS é a porta de golpe de clonagem de WhatsApp e SIM swap, e eu sei como funciona. Código por SMS sem senha, pra dado financeiro, me deixa desconfiado. E-mail com 2FA eu controlo melhor.

Subiria o que já lancei? Não. Se eu criasse, começava do zero, com dado de mentira. Só subia dado real depois de uns seis meses sem incidente e com política clara.

O que me faria criar: a empresa/pessoa com CNPJ, política de privacidade escrita com nome de encarregado (DPO), contrato ou termo de operador, servidor no Brasil ou com cláusula clara, e criptografia de verdade, de forma que nem o criador consiga ler. O que me faria desistir na hora: justamente o "o criador consegue ver". E o "projeto de uma pessoa só": se ele ficar doente ou perder o interesse, o dado do cliente vai pra onde? Os 60 dias de aviso ajudam, mas é pouco pra cliente que não lê e-mail.

Alguém convenceria ou impediria? Cliente meu convenceria, se pedisse. O MEI acha ótimo não perder dado e compartilhar comigo pelo WhatsApp. Eu é que seria o freio, e acho que eu seguraria os clientes, porque a responsabilidade moral de ter indicado é minha. Minha esposa nem entra nessa.

Qual garantia pesa mais: "exportar tudo a qualquer momento" e "apagar a conta", porque é o "como saio" que eu sempre pergunto. Cópia de segurança diária ajuda, mas eu queria saber onde e por quanto tempo. O que falta: criptografia que impeça o criador de ler, alguém independente conferindo, e uma entidade jurídica responsável. Sem isso, o sem-conta, com dado só no aparelho, é melhor pra mim.

CONTA: não

### Fase 4 — riscos

Pesam o 5 e o 6, em primeiro lugar, e o 1 logo atrás. Vazamento de dado de cliente com nome, fiado e dívida é problema de LGPD pra valer, e o criador não tem estrutura pra responder. O 5 eu já tinha falado: ver o dado e ninguém conferir. O 6: projeto de uma pessoa, se some, o cliente MEI não vai ler aviso de 60 dias.

O 2 também me pega. Golpe de "sua conta será apagada, clique aqui" eu vejo toda semana com DAS falso. Se o app vira conhecido, vira isca de golpe, e o cliente não distingue. O 3, chip roubado, é real, e SIM swap já derrubou conta de gente que eu conheço. O 4 e o 7 e o 8 pouco me incomodam, é do jogo.

Mudei de ideia sobre a conta? Não, só fico mais firme. Pra mim eles não derrubam o uso do site sem conta, que é o que me serve: dado no aparelho, cópia pro Drive. Os riscos da conta não me fazem desistir do site, fazem eu não passar pra conta.

O que precisaria existir: empresa com CNPJ e encarregado de dados, política escrita, criptografia que nem o criador leia, auditoria de terceiro, histórico de uns dois anos no ar, e de preferência um aplicativo na loja ou um nome que eu já conheça. Contador ou banco indicando ajuda, mas aí o contador sou eu, então eu preciso primeiro estar seguro. Código aberto auditado pesa, mas só se alguém sério auditar de fato, não só estar no GitHub.

Recomendaria a versão com conta? Hoje, não. A versão sem conta eu recomendaria pra MEI com ressalvas: salvar cópia toda sexta e mandar pro meu WhatsApp, e deixar claro que não substitui nota fiscal, controle do limite do MEI nem a minha escrituração. Como ferramenta pro cliente parar de me mandar foto, é um começo bom, principalmente o "Baixar para o contador".

Nota de 0 a 10 de estar usando daqui a 3 meses, se a versão com conta existisse: 4. Eu mesmo, pouco, porque já tenho sistema. Uso de teste, e por indicação a uns poucos clientes, sem conta.

---

## Priscila Andrade Cordeiro

### Fase 1 — problema

Eu controlo com planilha e com o app do banco. Sou bancária e economista, então a planilha é minha casa, mas confesso que o app do banco só mostra o banco dele, né. Dinheiro vivo e a parte da publi que cai irregular eu lanço na mão. O marido assume metade do apê, então tem também aquele acerto de casal que ainda fica no zap, na base do "depois eu te passo". Isso é o que mais escapa.

Perder dado: já, e foi doído. Uma conta antiga do Instagram foi invadida e eu perdi mais de um ano de post e mensagem de seguidora. Recuperei uma parte, mas não tudo. Desde aí eu tenho mania de backup. Troca de celular eu nunca perdi nada porque uso iPhone e gerenciador de senha, mas já vi seguidora chorando por perder foto e anotação.

Mais de um aparelho: uso sim. iPhone 13, notebook e tablet. Então se um app só funciona num aparelho, já me incomoda.

Criar conta e se arrepender: ave, várias. Tenho três e-mails justamente por isso, um pra coisa séria, um pra cadastro e outro pro perfil. Spam é o que mais pega, meu número é público no perfil, então recebo lixo todo dia.

Golpe: tentativa eu recebo toda semana, falso patrocínio, link de "verificação". Identifico quase tudo. Mas uma vez caí, paguei R$ 380 numa falsa taxa de publi. Foi vergonha, e é por isso que eu falo tanto disso pras meninas.

### Fase 2 — produto

Primeira reação: gostei do texto da privacidade, tá em português claro, diz quem fez, que não tem propaganda nem empréstimo, código aberto. Isso eu cobro de todo app que indico. Sem cadastro, sem CPF, sem dado do banco: já passa no meu primeiro filtro. Me desconfia um pouco o "projeto pessoal de estudo", uma pessoa só por trás. Pra mim, que sei ler risco, é ok. Pra seguidora de baixa renda, é um risco: e se o moço parar de manter?

Faria primeiro: abria no iPhone, criava um orçamento de teste, lançava "mercado 52,30" no lançamento rápido e testava a importação do CSV do banco. Depois salvava a cópia pra ver se restaura no notebook.

Não entendi bem: o que acontece se eu limpar o histórico do navegador ou o Safari apagar os dados do site? Isso eu preciso ter muito claro, porque é aí que a seguidora perde tudo. Também não ficou claro se no iPhone, no modo "tela de início", os dados são os mesmos do Safari. Dois aparelhos não sincronizam, né, só por cópia manual.

Dados só no aparelho: pra privacidade é ótimo, nenhum servidor pra vazar. Pra perda é ruim, porque depende da pessoa lembrar. Eu mesma, que perdi um ano de conversa, sei que gente não faz backup sozinha. A faixa amarela ajuda.

Cópia: eu salvaria sim, mandava pro Drive e pro notebook. Seguidora de baixa renda, metade ia ignorar a faixa.

### Fase 3 — a versão com conta

Criaria, sim, mas pra mim, por e-mail. Tenho três e-mails, uso o de cadastro, que já é o lixeiro. Meu celular eu não dou de graça: ele é público e já vive cheio de spam e tentativa de golpe, então eu só dou pra 2FA e só se a política for clara. Num projeto de uma pessoa só, vai pelo e-mail. Código por e-mail sem senha me agrada, o gerenciador nem precisa lembrar nada.

Subir o que já lancei: no começo não. Criava a conta, lançava dado de teste uns 15 dias e só depois subia. Dado de orçamento da casa tem valor de financiamento, renda de publi, tudo isso. Confiar em servidor alugado cuja única pessoa que cuida pode ver tudo, sem ninguém conferindo, é diferente de confiar em banco supervisionado ou no Google, que são os que eu confio.

O que me faria criar: perder dado (eu já perdi) e usar em dois aparelhos, mais o compartilhar com o marido, que acaba com o zap do "depois eu te passo". O que me faria desistir na hora: se pedisse CPF, se mandasse e-mail de propaganda, ou se a política de privacidade fosse enrolada e em juridiquês.

Quem me convenceria: o marido, que hoje já cobra mais clareza no acerto das contas. Quem me impediria: eu mesma, o lado de bancária, que pergunta "e se vazar?".

A garantia que mais pesa: exportar tudo e apagar a conta. Com isso eu sei que consigo sair. A que falta: alguém de fora conferindo, uma auditoria, ou pelo menos criptografia de modo que nem o criador leia. E o que acontece se ele sumir antes dos 60 dias? Um aviso de 60 dias só vale se ele estiver vivo e com acesso ao e-mail.

CONTA: sim

### Fase 4 — riscos

Pesam pra mim o 5, o 6 e o 1. O 5 e o 6 vêm juntos: ele vê tudo e ninguém confere, e se ele some, some tudo. O vazamento eu aceito, banco grande vaza também, mas quem sofre é seguidora de baixa renda, que vê "fiado" e dívida na internet. O 2 (golpe do código) me preocupa mais pelas minhas seguidoras que por mim: eu identifico, elas nem sempre. Eu teria que fazer um post explicando "o site NUNCA pede o código". O 3 eu resolvo cadastrando e-mail. O 4 e o 8 pouco me incomodam, desde que continue grátis e sem limite pro básico.

Mudar de ideia sobre a conta: eu continuo com a minha, só com dado de teste e com e-mail. Não subo os dados reais até ter algo que me deixe segura. Os riscos não me fariam desistir, só me deixam cautelosa.

O que precisaria existir pra eu confiar mais: um nome conhecido usando, código aberto auditado de verdade (alguém de fora lendo), e se um banco ou contador indicasse seria o melhor. Também uma segunda pessoa com acesso de emergência, pra não depender de um só. App na loja ajuda, mas não é o que decide.

Recomendaria a versão com conta? Pra seguidora, não de cara. Eu indicaria o site sem conta, que já funciona, com a cópia salva no Drive, e explicaria o risco da conta pra quem quiser pular. Pra quem tem marido ou sócio e precisa compartilhar, talvez, avisando tudo isso antes. Se eu indico e der problema, o prejuízo é dela, não meu.

Nota: 6. Eu uso planilha, então daria um mês de teste. Mas o site é simples, em português, e o compartilhamento com o marido é um motivo concreto.

---

## Maria Aparecida Lopes de Oliveira

### Fase 1 — problema

**Como você controla o dinheiro hoje?**
Rapaz, eu controlo tudo aqui em casa no caderno de capa preta e nos potes e envelope. Separo o dinheiro da luz, da água, do mercado, a mesada do Bruno... Pago as conta na lotérica, que eu confio. O que entra é o salário do meu marido e a marmita que eu vendo pra vizinha. Quando o cartão do Bruno atrasa, sobra pra mim pagar. É corrido, mas eu sei onde tá cada coisa porque tá no caderno. Meu medo é o caderno se perder.

**Já perdeu anotação, foto, conversa ou dado ao trocar ou perder o celular?**
Já, foi. O Bruno formatou o celular e apagou as foto da casa antiga, tudo. Chorei. E eu já troquei de número duas vez e ele teve que recadastrar tudo, foi um aperreio.

**Usa mais de um aparelho?**
Uso o meu, um Samsung A03, e tenho o celular velho do Bruno, que só pega no Wi-Fi.

**Já criou conta em app e se arrependeu?**
Eu mesma quase não crio, o Bruno é quem instala. Tenho uns 10 app e quase tudo foi ele. Tenho um e-mail do Hotmail que ele criou, mas a senha eu anotei num papel e perdi, então nunca uso. Dar meu número eu dou pra lotérica e pro mercado, que mal tem?

**Já caiu em golpe?**
Já. Ligaram dizendo que era a central do cartão do Bruno, pediram um código, eu dei, e foi R$ 1.200 de uma vez. O banco não devolveu. Isso doeu demais, é muito dinheiro pra nós. Desde esse dia eu fico com o pé atrás com ligação e com código.

### Fase 2 — produto

**Primeira reação:** Ói, é um site, sem baixar nada e sem cadastro, achei bom. Sem pedir CPF nem senha, eu gosto, porque depois do golpe eu tenho medo de pedir coisa. Agora, se o Bruno não botar pra mim eu não sei se eu mesma ia achar. Tanto faz pra mim, quem decide é ele, eu só quero que meu caderno não se perca.

**O que faria primeiro:** Pedia o Bruno pra abrir e criar um orçamento do mês, "Novembro". Aí eu botava o dinheiro que tem pra gastar e lançava as conta da casa, luz, água, a marmita. A parte de "quem me deve" eu ia gostar, que vizinha me deve marmita fiada e eu anoto no caderno e esqueço.

**O que não entendi:** Esse negócio de CSV, extrato, importar... não entendi nada, isso é pro Bruno. Também não entendi direito "neste navegador", que é isso? É o Chrome? E se eu abrir no outro celular, o do Bruno, vai tá lá?

**Dados só no aparelho:** Por um lado é bom, ninguém mexe, não vai pra empresa nenhuma. Por outro lado me dá aperreio: e se o Bruno formatar o celular de novo, como já fez com as foto? Perdi tudo de novo. É o mesmo medo do caderno.

**Salvaria a cópia?** Salvava sim, se o Bruno me mostrar, e mandava pro WhatsApp que eu sei usar. Pra mim sozinha, esquecia. A faixa amarela ajudava a lembrar. Drive eu não sei usar, WhatsApp sim.

### Fase 3 — a versão com conta

**Criaria a conta?** Olhe, se resolve o meu medo de perder o caderno, eu criava sim. Mas não ia ser eu sozinha, ia ser com o Bruno do lado. Se o Bruno disser "mãe, cria", eu crio. Tanto faz pra mim, o que eu quero é não perder.

**Celular ou e-mail?** Celular. E-mail eu não uso, o Hotmail eu nem sei a senha, perdi o papel. Número eu dou pra lotérica e pro mercado, que mal tem? Só que o código de SMS me dá um arrepio, porque foi assim que me roubaram os R$ 1.200: pediram código. Então só digitava o código no site mesmo, aberto por mim ou pelo Bruno, e mais nada pra ninguém. Se alguém me ligasse pedindo o código desse site eu desligava.

**Subiria o que já lançou?** Subia, é o objetivo, né? Se é pra guardar, que guarde tudo.

**O que me faria criar:** não perder mais nada se o Bruno formatar ou se eu trocar de chip. Eu já troquei de número duas vez, então me preocupa: se eu mudar o número, como entro? Se o Bruno disser que dá, tudo bem.

**O que me faria desistir na hora:** se pedisse CPF, senha, dado do banco. Aí não. Ou se desse qualquer pedido estranho de código por ligação.

**Alguém convenceria ou impediria?** O Bruno é quem decide. Meu marido nem liga pra isso. Se o Bruno achar bom, eu faço.

**Qual garantia pesa mais, e qual falta:** pesa mais ser de graça, sem propaganda e sem pedir CPF. Pesa também o botão de exportar e a cópia continuar existindo. Falta uma pessoa de confiança, tipo banco ou lotérica, cuidando, porque o rapaz sozinho vendo meus lançamentos... mas eu só tenho marmita e conta de luz, que ele vai querer ver? Me preocupa pouco. O que falta é saber que se o site acabar, eu não perco o caderno, aí avisar com 60 dias ajuda.

CONTA: sim

### Fase 4 — riscos

**Quais pesam?** O do golpe pesa mais pra mim, já caí uma vez. O número 3 também, de perder o chip e trocar de número, que eu já fiz duas vez. O vazamento pesa pouco, minha vida é marmita e conta de luz. O de ser uma pessoa só me incomoda um pouco, mas o aviso de 60 dias ajuda.

**Algum faz mudar de ideia?** Não muda, mas me deixa cismada. Se o Bruno não estiver do lado eu não faço nada, porque eu me atrapalho e posso cair em mensagem falsa. Só comentando.

**O que precisaria pra confiar mais:** alguém conhecido usando, principalmente o Bruno e a gente da família. Se a lotérica ou o banco indicasse, aí eu confiava de olho fechado. Código aberto auditado eu nem sei o que é, não faz diferença pra mim. App na loja ajudava, parece mais de verdade.

**Recomendaria?** Talvez. Pra uma amiga que faz marmita, eu indicava, mas dizendo pra pedir ajuda de filho ou neto pra criar.

**Nota de 0 a 10 de estar usando em 3 meses:** 5. Depende do Bruno manter. Se ele ajudar, uso, se não, volto pro caderno.
