import LegalLayout, { Section } from './LegalLayout'
import { CONTROLLER, LEGAL_VERSION, REPO_URL } from '../../utils/company'
import { href } from '../../utils/route'

// Termos de Uso, no modelo do Formandos, em linguagem simples.
function TermsPage() {
    return (
        <LegalLayout title="Termos de Uso" version={`Versão ${LEGAL_VERSION.terms} · em vigor desde ${LEGAL_VERSION.date}`}>
            <p>
                Estes termos são as regras de uso do Budget App. Ao criar a conta, você diz que leu e concorda com eles e com a{' '}
                <a className="underline" href={href('/privacidade')}>Política de Privacidade</a>.
            </p>

            <Section title="1. O que é o Budget App">
                <p>
                    Um app gratuito para anotar o dinheiro de casa e de um pequeno negócio: o que entra, o que sai, contas, parcelas,
                    fiado e avisos. É um projeto pessoal de {CONTROLLER.name}, sem propaganda e sem venda de dados.
                </p>
            </Section>

            <Section title="2. Quem pode usar">
                <p>A conta é só para maiores de 18 anos. Cada pessoa usa a própria conta.</p>
            </Section>

            <Section title="3. Sua conta">
                <ul className="list-disc space-y-1 pl-5">
                    <li>Mantenha a senha e o código de recuperação só com você. Ninguém do Budget App vai pedi-los.</li>
                    <li>Se perceber um aparelho estranho em "Minha conta", desconecte e troque a senha.</li>
                    <li>Você pode baixar seus dados e apagar a conta quando quiser, em "Minha conta".</li>
                </ul>
            </Section>

            <Section title="4. Seus lançamentos e a cópia">
                <p>
                    Os lançamentos são seus. Eles ficam no seu aparelho e, se você ligar a cópia automática, numa cópia trancada que
                    só os seus aparelhos e o seu código de recuperação abrem. <strong>Se você perder todos os aparelhos e o código, não
                    temos como recuperar a cópia.</strong> Sem a cópia automática, limpar o navegador ou trocar de aparelho apaga os
                    lançamentos daquele aparelho: salve uma cópia em arquivo de vez em quando.
                </p>
            </Section>

            <Section title="5. O que o app não é">
                <ul className="list-disc space-y-1 pl-5">
                    <li>Não é banco, não guarda nem move dinheiro, e não oferece empréstimo ou crédito.</li>
                    <li>Não é aconselhamento financeiro, contábil ou jurídico. Os avisos de DAS e o relatório do ano são ajudas: confira sempre com o seu contador e no Portal do Empreendedor.</li>
                    <li>O app não envia nada à Receita Federal.</li>
                </ul>
            </Section>

            <Section title="6. Uso correto">
                <p>
                    Não use o app para fraude, para invadir a conta de outra pessoa, nem para sobrecarregar o serviço com robôs. Contas
                    usadas assim podem ser suspensas ou apagadas.
                </p>
            </Section>

            <Section title="7. Disponibilidade">
                <p>
                    Fazemos o possível para o app funcionar sempre, e ele abre mesmo sem internet depois do primeiro acesso. Mas, por
                    ser gratuito, pode ficar fora do ar às vezes ou mudar. Se um dia o projeto for encerrado, avisamos com pelo menos
                    60 dias e mantemos a opção de baixar tudo até o fim.
                </p>
            </Section>

            <Section title="8. Código aberto">
                <p>
                    O código pode ser conferido por qualquer pessoa em <a className="underline" href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>.
                    A ilustração Amico é de Storyset (Freepik), usada com atribuição.
                </p>
            </Section>

            <Section title="9. Mudanças nestes termos">
                <p>Avisamos no app e por e-mail antes de uma mudança valer. Se não concordar, você pode baixar seus dados e apagar a conta.</p>
            </Section>

            <Section title="10. Lei e foro">
                <p>
                    Valem as leis do Brasil, incluindo a Lei Geral de Proteção de Dados (LGPD), o Marco Civil da Internet e o Código de
                    Defesa do Consumidor, no que couber. Qualquer questão pode ser resolvida no foro da sua cidade.
                </p>
            </Section>
        </LegalLayout>
    )
}

export default TermsPage
