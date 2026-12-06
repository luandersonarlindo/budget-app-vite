// E-mails da conta (Nodemailer por SMTP): confirmar o e-mail, definir/trocar senha e boas-vindas.
// Sem SMTP_HOST o e-mail não sai: o texto, com o link, aparece no terminal do servidor (desenvolvimento).
import nodemailer from 'nodemailer'

const ANTI_SCAM = 'O Budget App nunca liga, nunca manda mensagem no WhatsApp e nunca pede código, senha, PIN ou dados do banco. Se alguém pedir, é golpe.'

// Valores colados no painel às vezes vêm com aspas ou espaços; a senha de app do Gmail aparece em
// grupos ("abcd efgh ijkl mnop") e vai sem os espaços.
const unquote = (value) => String(value || '').trim().replace(/^(["'])(.*)\1$/, '$2').trim()
export function smtpCredentials(env = process.env) {
    return {
        host: unquote(env.SMTP_HOST),
        port: Number(unquote(env.SMTP_PORT)) || 587,
        user: unquote(env.SMTP_USER).replace(/^<(.*)>$/, '$1').trim(),
        pass: unquote(env.SMTP_PASS).replace(/\s+/g, '')
    }
}

// O que dá para mostrar sem revelar segredo: usuário mascarado e o tamanho da senha já limpa.
export function smtpHints(env = process.env) {
    const { user, pass, host, port } = smtpCredentials(env)
    const [name = '', domain = ''] = user.split('@')
    const raw = String(env.SMTP_PASS || '')
    return {
        host,
        port,
        usuario: user.includes('@') ? `${name.slice(0, 2)}•••@${domain}` : 'sem @ (precisa ser o e-mail completo)',
        tamanhoSenha: pass.length,
        senhaTinhaAspasOuEspacosNasPontas: raw !== raw.trim() || /^["']|["']$/.test(raw.trim())
    }
}

let transport = null
function getTransport() {
    const { host, port, user, pass } = smtpCredentials()
    if (!host) return null
    if (!transport) {
        transport = nodemailer.createTransport({
            host,
            port,
            secure: port === 465,
            auth: user ? { user, pass } : undefined
        })
    }
    return transport
}

function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]))
}

// Monta texto e HTML simples, com um botão e o aviso antigolpe no fim (RNF-12).
export function buildEmail({ name, intro, action, url, outro, code }) {
    const hello = name ? `Olá, ${name}!` : 'Olá!'
    const text = [hello, '', intro, '', code ? `Seu código: ${code}` : null, url ? `${action}: ${url}` : null, outro ? `\n${outro}` : null, '', '—', ANTI_SCAM]
        .filter((line) => line !== null).join('\n')
    const button = url
        ? `<p style="margin:24px 0"><a href="${escapeHtml(url)}" style="background:#007A55;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;display:inline-block">${escapeHtml(action)}</a></p>
           <p style="font-size:13px;color:#4C4C56">Se o botão não abrir, copie este endereço no navegador:<br>${escapeHtml(url)}</p>`
        : ''
    const html = `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#FAFAFB;font-family:Arial,Helvetica,sans-serif;color:#09090B">
<div style="max-width:520px;margin:0 auto;padding:24px">
<h1 style="font-size:20px;margin:0 0 16px">Budget App</h1>
<p style="font-size:16px">${escapeHtml(hello)}</p>
<p style="font-size:16px;line-height:1.5">${escapeHtml(intro)}</p>
${code ? `<p style="margin:24px 0;font-size:32px;font-weight:700;letter-spacing:8px">${escapeHtml(code)}</p>` : ''}
${button}
${outro ? `<p style="font-size:16px;line-height:1.5">${escapeHtml(outro)}</p>` : ''}
<hr style="border:none;border-top:1px solid #E4E4E7;margin:24px 0">
<p style="font-size:13px;color:#4C4C56;line-height:1.5"><strong>${escapeHtml(ANTI_SCAM)}</strong></p>
</div></body></html>`
    return { text, html }
}

export async function sendMail({ to, subject, ...content }) {
    const { text, html } = buildEmail(content)
    const smtp = getTransport()
    if (!smtp) {
        console.log(`[mail] (sem SMTP_HOST, não enviado) Para: ${to}\nAssunto: ${subject}\n${text}\n`)
        return
    }
    try {
        await smtp.sendMail({ from: unquote(process.env.EMAIL_FROM) || smtpCredentials().user, to, subject, text, html })
    } catch (error) {
        // O Better Auth só registra "Failed to run background task": aqui fica o motivo, sem segredos.
        console.error(`[mail] falhou (${error.code || error.name}${error.responseCode ? ` ${error.responseCode}` : ''}): ${error.message}`)
        throw error
    }
}

// Testa a conexão e o login no SMTP (usado por /api/health?smtp=1). Devolve só o código do problema.
export async function checkSmtp() {
    const smtp = getTransport()
    if (!smtp) return { ok: false, motivo: 'SMTP_HOST não definido' }
    try {
        await smtp.verify()
        return { ok: true }
    } catch (error) {
        const hints = {
            EAUTH: 'o Gmail recusou o usuário ou a senha de app (confira SMTP_USER e SMTP_PASS)',
            ETIMEDOUT: 'sem resposta do servidor SMTP (confira SMTP_HOST e SMTP_PORT)',
            ECONNECTION: 'não conectou ao servidor SMTP (confira SMTP_HOST e SMTP_PORT)',
            ESOCKET: 'erro de conexão segura (confira SMTP_PORT: 587)',
            EDNS: 'endereço do SMTP_HOST não encontrado'
        }
        return { ok: false, codigo: error.code || error.name, resposta: error.responseCode || null, motivo: hints[error.code] || 'erro ao conectar no SMTP', ...smtpHints() }
    }
}

export const emails = {
    verify: (user, url) => sendMail({
        to: user.email,
        subject: 'Confirme seu e-mail no Budget App',
        name: user.name,
        intro: 'Falta só um passo para usar sua conta: confirme que este e-mail é seu.',
        action: 'Confirmar meu e-mail',
        url,
        outro: 'O link vale por 1 hora. Se não foi você que criou a conta, ignore este e-mail.'
    }),
    resetPassword: (user, url) => sendMail({
        to: user.email,
        subject: 'Definir a senha do Budget App',
        name: user.name,
        intro: 'Recebemos um pedido para definir ou trocar a senha da sua conta.',
        action: 'Definir minha senha',
        url,
        outro: 'O link vale por 1 hora. Se não foi você, ignore: sua senha continua a mesma.'
    }),
    // RF-40: código de 6 números para entrar sem senha.
    signInCode: (email, code) => sendMail({
        to: email,
        subject: `${code} é o seu código para entrar no Budget App`,
        intro: 'Digite este código na tela de entrar do Budget App. Ele vale por 10 minutos.',
        code,
        outro: 'Não passe este código para ninguém. Se não foi você que pediu, ignore este e-mail: sem o código, ninguém entra.'
    }),
    welcome: (user) => sendMail({
        to: user.email,
        subject: 'Boas-vindas ao Budget App',
        name: user.name,
        intro: 'Sua conta está pronta. Depois de entrar uma vez, o app abre e anota mesmo sem internet.',
        outro: 'Seus lançamentos continuam guardados primeiro no seu aparelho.'
    })
}
