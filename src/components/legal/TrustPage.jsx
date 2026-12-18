import LegalLayout, { Section } from './LegalLayout'
import { CONTROLLER, REPO_URL } from '../../utils/company'
import { href } from '../../utils/route'

const AUDIT_URL = `${REPO_URL}/blob/main/docs/auditoria-direitos/relatorios/2026-11-28-ciclo-1.md`

// Página pública "Quem responde e como levar tudo embora" (RNF-16, com RF-38 e RNF-13).
// Na série 2 de simulações, a pergunta "quem responde, quem paga, onde ficam os dados" apareceu em 7 de 10.
// Ao mudar um fato aqui (custo, hospedagem, revisão de fora), confira a Política de Privacidade e os Termos.
// O mesmo texto aparece aqui (página pública, para quem ainda não entrou) e em "Sobre e privacidade" (inApp).
export function TrustContent({ inApp = false }) {
    return (
        <>
            <p>
                Antes de anotar seu dinheiro num app, é justo saber quem está por trás, quem paga a conta, onde ficam os dados e como
                levar tudo embora. Aqui está tudo isso, em um lugar só.
            </p>

            <Section title="1. Quem faz e responde">
                <p>
                    O Budget App é um <strong>projeto independente, feito e mantido por uma pessoa</strong>: {CONTROLLER.name}, de{' '}
                    {CONTROLLER.city}. Ele responde pelo app e pelos seus dados (é o encarregado, ou DPO, da LGPD). Não há empresa,
                    CNPJ nem equipe.
                </p>
                <ul className="list-disc space-y-1 pl-5">
                    <li>
                        <strong>Dúvida ou pedido sobre seus dados:</strong>{' '}
                        <a className="underline [overflow-wrap:anywhere]" href={`mailto:${CONTROLLER.email}`}>{CONTROLLER.email}</a>, com resposta em até 15 dias.
                    </li>
                    <li>
                        <strong>Erro ou sugestão:</strong> abra um pedido no{' '}
                        <a className="underline" href={`${REPO_URL}/issues`} target="_blank" rel="noreferrer">GitHub</a>, onde a resposta fica à vista de todos.
                    </li>
                </ul>
                <p>
                    <strong>Não temos telefone nem WhatsApp, de propósito.</strong> Assim, qualquer ligação ou mensagem dizendo ser do
                    Budget App é golpe: o app nunca pede código, senha, PIN ou dados do banco.
                </p>
            </Section>

            <Section title="2. Quem paga e quanto custa">
                <p>
                    Hoje o app roda nos planos gratuitos da <strong>Vercel</strong> (o site e o servidor) e do <strong>Neon</strong>{' '}
                    (o banco de dados): <strong>custa R$ 0 por mês</strong>. Se passar a custar, o responsável paga do próprio bolso.
                </p>
                <p>O app não mostra propaganda, não vende dados e não oferece empréstimo nem crédito.</p>
            </Section>

            <Section title="3. Onde ficam os seus dados">
                <ul className="list-disc space-y-1 pl-5">
                    <li>
                        <strong>Seus lançamentos</strong> (gastos, vendas, fiado): <strong>neste aparelho</strong>, no navegador. Só saem
                        dele se você ligar a cópia automática.
                    </li>
                    <li>
                        <strong>Cópia automática</strong> (se você ligar): no banco do Neon, em São Paulo, trancada no seu aparelho antes
                        de sair. Nem o responsável consegue ler.
                    </li>
                    <li>
                        <strong>Sua conta</strong> (nome, e-mail, senha embaralhada e a data em que aceitou os termos): no banco do Neon,
                        em São Paulo.
                    </li>
                    <li>
                        <strong>Cópia de segurança do banco:</strong> uma por dia, guardada pelo responsável por 30 dias.
                    </li>
                    <li>
                        O site e o servidor passam pela Vercel, que pode usar servidores fora do Brasil. Detalhes na{' '}
                        <a className="underline" href={href('/privacidade')}>Política de Privacidade</a>.
                    </li>
                </ul>
            </Section>

            <Section title="4. Como conferir que nada sai do seu celular">
                <ul className="list-disc space-y-1 pl-5">
                    <li>
                        <strong>Ligue o modo avião e anote um gasto.</strong> O app continua funcionando, porque os lançamentos ficam
                        no celular.
                    </li>
                    <li>
                        <strong>Em "Minha conta", toque em "Baixar tudo o que a conta guarda".</strong> O arquivo mostra tudo o que o
                        servidor tem sobre você. Sem a cópia automática, seus lançamentos não estão lá; com ela, estão trancados.
                    </li>
                    <li>
                        <strong>O código é aberto</strong> no{' '}
                        <a className="underline" href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>: quem entende de
                        programação pode conferir o que o app faz.
                    </li>
                </ul>
            </Section>

            <Section title="5. Quem conferiu a segurança">
                <p>
                    <strong>Até hoje, ninguém de fora revisou o app.</strong> O responsável faz uma auditoria interna, com testes
                    automáticos e conferências no servidor, e publica o{' '}
                    <a className="underline" href={AUDIT_URL} target="_blank" rel="noreferrer">relatório</a>. Isso tem limite: quem faz é
                    a mesma pessoa que confere.
                </p>
                <p>
                    <strong>Dividir a casa ou o negócio com outra pessoa, por convite, está em teste e vem desligado</strong> (em
                    "Recursos em teste"). Antes da revisão, três pontos já foram corrigidos: quando alguém sai, a chave da parte
                    dividida é trocada, e quem saiu não lê o que vier depois; o código do convite não vai mais no link do
                    WhatsApp, e quem convida o diz por telefone ou pessoalmente; e o que alguém apagou no negócio não volta quando
                    as duas pessoas mexem ao mesmo tempo. Essa parte ainda não foi revisada por ninguém de fora. A revisão por uma
                    pessoa de fora (um colega ou professor) ainda vai ser feita, e o resultado vai aparecer aqui.
                </p>
            </Section>

            <Section title="6. Como levar tudo embora">
                <ul className="list-disc space-y-1 pl-5">
                    <li>
                        <strong>Planilha:</strong> {inApp ? 'no Perfil, em "Dinheiro de casa" e em "Meu negócio"' : 'no app, em Perfil'}, botões "Planilha da casa"
                        e "Planilha do negócio". Abre no Excel e no Google Planilhas, sem o app.
                    </li>
                    <li>
                        <strong>Cópia de tudo:</strong> {inApp ? 'no topo desta página' : 'no Perfil, em "Sobre e privacidade"'}, botão "Salvar cópia
                        de tudo". Ela volta para o app em qualquer aparelho, com "Restaurar cópia".
                    </li>
                    <li>
                        <strong>Apagar a conta:</strong> em "Minha conta". Tudo some do banco na hora; as cópias de segurança são
                        apagadas em até 30 dias.
                    </li>
                </ul>
                {!inApp && (
                    <p>
                        <a className="underline" href={href('/dashboard')}>Abrir o app</a>
                    </p>
                )}
            </Section>

            <Section title="7. Se o projeto parar">
                <p>
                    Avisamos com pelo menos <strong>60 dias</strong> de antecedência e mantemos o "baixar tudo" até o último dia (item 7
                    dos <a className="underline" href={href('/termos')}>Termos de Uso</a>). Seus lançamentos continuam no seu aparelho, e
                    a planilha abre sem o app.
                </p>
            </Section>
        </>
    )
}

function TrustPage() {
    return (
        <LegalLayout title="Quem responde pelo Budget App" version="Atualizado em 05/12/2026">
            <TrustContent />
        </LegalLayout>
    )
}

export default TrustPage
