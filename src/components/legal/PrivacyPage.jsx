import LegalLayout, { Section } from './LegalLayout'
import { CONTROLLER, LEGAL_VERSION, REPO_URL } from '../../utils/company'

// Política de Privacidade (LGPD, RNF-10), no modelo do Formandos, em linguagem simples.
// Revisada pelo responsável; recomenda-se revisão jurídica antes de abrir ao público em escala.
function PrivacyPage() {
    return (
        <LegalLayout title="Política de Privacidade" version={`Versão ${LEGAL_VERSION.privacy} · em vigor desde ${LEGAL_VERSION.privacyDate}`}>
            <p>
                Esta página explica, em palavras simples, quais dados o Budget App guarda, para quê, por quanto tempo e como
                você decide sobre eles. A regra principal: <strong>seus lançamentos ficam no seu aparelho</strong>, e o que sobe
                para o servidor vai trancado de um jeito que nem nós conseguimos ler.
            </p>

            <Section title="1. Quem cuida dos seus dados">
                <p>
                    O responsável (controlador) e encarregado pelo tratamento de dados (DPO) é <strong>{CONTROLLER.name}</strong>, pessoa física, de {CONTROLLER.city}.
                    Para qualquer pedido sobre seus dados, escreva para <a className="underline" href={`mailto:${CONTROLLER.email}`}>{CONTROLLER.email}</a>.
                    Respondemos em até 15 dias.
                </p>
            </Section>

            <Section title="2. O que fica só no seu aparelho">
                <p>
                    Os meses, gastos, vendas, fiado, parcelas, divisão de contas e preferências de tela ficam no navegador do seu
                    aparelho. Eles <strong>não são enviados</strong> ao servidor, a menos que você ligue a cópia automática (item 4).
                </p>
            </Section>

            <Section title="3. O que o servidor guarda sobre você">
                <ul className="list-disc space-y-1 pl-5">
                    <li><strong>Conta:</strong> nome, e-mail, a data em que você aceitou estes termos, e a senha guardada só em forma embaralhada (hash), nunca a senha em si.</li>
                    <li><strong>Entrar com o Google:</strong> o identificador da sua conta Google, a foto (se houver) e as chaves que o Google entrega para manter o login. Não usamos essas chaves para ler nada do seu Google.</li>
                    <li><strong>Sessões (aparelhos conectados):</strong> o endereço de internet (IP), o tipo de navegador e aparelho e as datas. Cada sessão vale 7 dias e some depois.</li>
                    <li><strong>Proteção contra abuso:</strong> o IP e o número de tentativas de entrar ou criar conta, por alguns minutos.</li>
                    <li><strong>Registro de segurança (auditoria):</strong> o número da sua conta, a ação (por exemplo, "conta apagada" ou "código de recuperação criado") e a data. Fica guardado por 5 anos, sem nome nem e-mail.</li>
                </ul>
                <p>Não pedimos nem guardamos CPF, dados do banco, cartão, localização ou contatos.</p>
            </Section>

            <Section title="4. Cópia automática (se você ligar)">
                <p>
                    Com a cópia automática ligada, seus lançamentos sobem <strong>criptografados no seu aparelho</strong> (AES-GCM de
                    256 bits). A chave que abre a cópia fica só nos seus aparelhos e no seu código de recuperação. O servidor guarda
                    o pacote fechado, a data e a versão. <strong>Nem quem cuida do servidor consegue ler.</strong> Por isso, se você
                    perder todos os aparelhos e o código de recuperação, a cópia não tem como ser aberta.
                </p>
                <p>
                    <strong>Se você dividir a casa ou o negócio com alguém</strong> (em "Minha conta", "Dividir com alguém"), a parte
                    dividida também sobe trancada, com uma chave que só os aparelhos de quem participa têm. Na casa, só sobem os
                    gastos que você marcar como "Dividido". No negócio, sobem os períodos e um histórico do que cada pessoa lançou,
                    mudou ou apagou, que fica enquanto o negócio for dividido. O servidor sabe quem participa, com que nome e com
                    que papel, mas não lê os valores. Quem é caixa só manda vendas e não recebe a chave. Sair não avisa ninguém;
                    quando quem criou para de dividir, tudo o que foi dividido some do servidor.
                </p>
            </Section>

            <Section title="5. Para que usamos os dados e com qual base na lei">
                <ul className="list-disc space-y-1 pl-5">
                    <li>Criar e manter a sua conta, deixar você entrar e guardar a cópia que você pediu: execução do serviço que você contratou (LGPD, art. 7º, V).</li>
                    <li>Aceite destes termos no cadastro: consentimento (art. 7º, I), que você pode retirar apagando a conta.</li>
                    <li>Registro de segurança e proteção contra abuso: legítimo interesse em manter o serviço seguro (art. 7º, IX).</li>
                </ul>
                <p>Não vendemos dados, não mostramos propaganda e não fazemos perfil de consumo. Nenhuma decisão é tomada por máquina sobre você.</p>
            </Section>

            <Section title="6. Com quem os dados passam (operadores)">
                <ul className="list-disc space-y-1 pl-5">
                    <li><strong>Vercel</strong> (hospedagem do site e da API): os pedidos podem passar por servidores fora do Brasil, com as proteções contratuais da empresa.</li>
                    <li><strong>Neon</strong> (banco de dados, em São Paulo).</li>
                    <li><strong>Google</strong> (entrar com o Google, se você escolher, e envio dos e-mails da conta pelo Gmail).</li>
                </ul>
                <p>Eles tratam os dados só para prestar esse serviço. Não repassamos dados para mais ninguém, salvo ordem da Justiça.</p>
            </Section>

            <Section title="7. Por quanto tempo">
                <ul className="list-disc space-y-1 pl-5">
                    <li>Conta e cópia automática: enquanto a conta existir. Ao apagar a conta, tudo some na hora do banco; as cópias de segurança do banco são guardadas por 30 dias e depois apagadas, então a conta some delas nesse prazo.</li>
                    <li>Sessões: 7 dias. Tentativas de entrar: alguns minutos. Registro de segurança: 5 anos.</li>
                </ul>
            </Section>

            <Section title="8. Seus direitos (LGPD, art. 18)">
                <ul className="list-disc space-y-1 pl-5">
                    <li><strong>Ver e levar seus dados:</strong> em "Minha conta", toque em "Baixar tudo o que a conta guarda".</li>
                    <li><strong>Corrigir:</strong> o nome, em "Minha conta", no botão "Corrigir meu nome"; o e-mail, escrevendo para o responsável.</li>
                    <li><strong>Apagar:</strong> em "Minha conta", toque em "Apagar a conta". É na hora e sem volta.</li>
                    <li><strong>Saber com quem compartilhamos:</strong> está no item 6.</li>
                    <li><strong>Retirar o consentimento:</strong> apague a conta.</li>
                    <li><strong>Reclamar:</strong> fale com o responsável e, se não resolver, com a Autoridade Nacional de Proteção de Dados (ANPD).</li>
                </ul>
            </Section>

            <Section title="9. Menores de 18 anos">
                <p>A conta é só para maiores de 18 anos, declarado no cadastro. Se soubermos de uma conta de menor, ela é apagada.</p>
            </Section>

            <Section title="10. Cookies e armazenamento">
                <p>
                    Usamos só um cookie necessário, que mantém você conectado. Não usamos cookies de propaganda nem de rastreamento.
                    O app guarda seus lançamentos e preferências no armazenamento do próprio navegador.
                </p>
            </Section>

            <Section title="11. Segurança e incidentes">
                <p>
                    Usamos HTTPS, senha embaralhada, sessões com validade, limite de tentativas, consultas protegidas e criptografia de
                    ponta a ponta na cópia. O código é aberto e pode ser conferido em <a className="underline" href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>.
                    Se houver um incidente que possa trazer risco a você, avisamos você e a ANPD.
                </p>
                <p><strong>Cuidado com golpes:</strong> o Budget App nunca liga, nunca manda mensagem no WhatsApp e nunca pede código, senha, PIN ou dados do banco.</p>
            </Section>

            <Section title="12. Mudanças nesta política">
                <p>Se esta política mudar, avisamos no app e por e-mail antes de valer. A versão e a data ficam no topo da página.</p>
            </Section>
        </LegalLayout>
    )
}

export default PrivacyPage
